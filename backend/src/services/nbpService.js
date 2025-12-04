const axios = require('axios');
const exchangeRateRepository = require('../repositories/exchangeRateRepository');
const Cache = require('../utils/cache');
const config = require('../config/config');
const { AppError } = require('../middleware/errorMiddleware');

const cache = new Cache(config.nbp.cacheTtl);

const SUPPORTED_CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF'];

exports.fetchCurrentRates = async () => {
  const cached = cache.get('current_rates');
  if (cached) {
    return cached;
  }
  
  try {
    const response = await axios.get(`${config.nbp.apiUrl}/exchangerates/tables/A?format=json`, {
      timeout: 5000,
    });
    
    const nbpRates = response.data[0].rates;
    const effectiveDate = response.data[0].effectiveDate;
    
    const rates = nbpRates
      .filter(r => SUPPORTED_CURRENCIES.includes(r.code))
      .map(r => {
        const midRate = r.mid;
        const spread = config.exchange.spreadPercentage / 100;
        
        return {
          currency: r.code,
          name: r.currency,
          buyRate: parseFloat((midRate * (1 + spread)).toFixed(4)),
          sellRate: parseFloat((midRate * (1 - spread)).toFixed(4)),
          midRate: parseFloat(midRate.toFixed(4)),
          effectiveDate,
        };
      });
    
    for (const rate of rates) {
      await exchangeRateRepository.save({
        currency: rate.currency,
        currencyName: rate.name,
        rate: rate.midRate,
        effectiveDate,
        source: 'NBP',
      });
    }
    
    cache.set('current_rates', rates);
    
    return rates;
  } catch (error) {
    console.error('Error fetching from NBP API:', error.message);
    
    const cachedRates = await exchangeRateRepository.findLatest();
    
    if (cachedRates.length > 0) {
      const rates = cachedRates.map(r => {
        const spread = config.exchange.spreadPercentage / 100;
        return {
          currency: r.currency,
          name: r.currencyName,
          buyRate: parseFloat((r.rate * (1 + spread)).toFixed(4)),
          sellRate: parseFloat((r.rate * (1 - spread)).toFixed(4)),
          midRate: parseFloat(r.rate),
          effectiveDate: r.effectiveDate,
        };
      });
      return rates;
    }
    
    throw new AppError('Unable to fetch exchange rates', 503, 'NBP_UNAVAILABLE');
  }
};

exports.fetchHistoricalRates = async (fromDate, toDate, currency = null) => {
  try {
    const currencies = currency ? [currency] : SUPPORTED_CURRENCIES;
    const allRates = [];
    
    for (const curr of currencies) {
      const response = await axios.get(
        `${config.nbp.apiUrl}/exchangerates/rates/A/${curr}/${fromDate}/${toDate}?format=json`,
        { timeout: 5000 }
      );
      
      const rates = response.data.rates.map(r => ({
        currency: curr,
        rate: parseFloat(r.mid.toFixed(4)),
        effectiveDate: r.effectiveDate,
      }));
      
      allRates.push(...rates);
    }
    
    return allRates;
  } catch (error) {
    console.error('Error fetching historical rates:', error.message);
    
    if (currency) {
      const dbRates = await exchangeRateRepository.findByCurrencyAndDateRange(
        currency,
        fromDate,
        toDate
      );
      
      return dbRates.map(r => ({
        currency: r.currency,
        rate: parseFloat(r.rate),
        effectiveDate: r.effectiveDate,
      }));
    }
    
    throw new AppError('Unable to fetch historical rates', 503, 'NBP_UNAVAILABLE');
  }
};

exports.fetchRateByDate = async (date) => {
  try {
    const response = await axios.get(
      `${config.nbp.apiUrl}/exchangerates/tables/A/${date}?format=json`,
      { timeout: 5000 }
    );
    
    const nbpRates = response.data[0].rates;
    
    return nbpRates
      .filter(r => SUPPORTED_CURRENCIES.includes(r.code))
      .map(r => ({
        currency: r.code,
        name: r.currency,
        rate: parseFloat(r.mid.toFixed(4)),
        effectiveDate: date,
      }));
  } catch (error) {
    throw new AppError('Unable to fetch rate for specified date', 404, 'RATE_NOT_FOUND');
  }
};

exports.applySpread = (rate, type) => {
  const spread = config.exchange.spreadPercentage / 100;
  
  if (type === 'BUY') {
    return parseFloat((rate * (1 + spread)).toFixed(4));
  } else if (type === 'SELL') {
    return parseFloat((rate * (1 - spread)).toFixed(4));
  }
  
  return rate;
};