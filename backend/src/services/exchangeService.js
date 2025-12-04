const nbpService = require('./nbpService');
const walletRepository = require('../repositories/walletRepository');
const transactionRepository = require('../repositories/transactionRepository');
const { AppError } = require('../middleware/errorMiddleware');
const config = require('../config/config');

exports.getCurrentRates = async () => {
  return await nbpService.fetchCurrentRates();
};

exports.getHistoricalRates = async (currency, fromDate, toDate) => {
  if (!currency || !fromDate || !toDate) {
    throw new AppError('Currency, from and to dates are required', 400, 'MISSING_PARAMS');
  }
  
  return await nbpService.fetchHistoricalRates(fromDate, toDate, currency);
};

exports.calculateExchange = (amount, rate, type) => {
  const spread = config.exchange.spreadPercentage / 100;
  
  if (type === 'BUY') {
    const buyRate = rate * (1 + spread);
    return amount / buyRate;
  } else if (type === 'SELL') {
    const sellRate = rate * (1 - spread);
    return amount * sellRate;
  }
  
  return 0;
};

exports.executeBuy = async (userId, currency, amountPLN) => {
  if (amountPLN < config.exchange.minTransactionPLN) {
    throw new AppError(
      `Minimum transaction amount is ${config.exchange.minTransactionPLN} PLN`,
      400,
      'AMOUNT_TOO_LOW'
    );
  }
  
  if (amountPLN > config.exchange.maxTransactionPLN) {
    throw new AppError(
      `Maximum transaction amount is ${config.exchange.maxTransactionPLN} PLN`,
      400,
      'AMOUNT_TOO_HIGH'
    );
  }
  
  const balancePLN = await walletRepository.getBalance(userId, 'PLN');
  
  if (balancePLN < amountPLN) {
    throw new AppError('Insufficient PLN balance', 400, 'INSUFFICIENT_FUNDS');
  }
  
  const rates = await nbpService.fetchCurrentRates();
  const currencyRate = rates.find(r => r.currency === currency);
  
  if (!currencyRate) {
    throw new AppError('Currency not supported', 400, 'INVALID_CURRENCY');
  }
  
  const amountForeign = this.calculateExchange(amountPLN, currencyRate.midRate, 'BUY');
  const buyRate = currencyRate.buyRate;
  
  await walletRepository.updateBalance(userId, 'PLN', -amountPLN);
  await walletRepository.updateBalance(userId, currency, amountForeign);
  
  const transaction = await transactionRepository.create({
    userId,
    type: 'BUY',
    currencyFrom: 'PLN',
    currencyTo: currency,
    amountFrom: amountPLN,
    amountTo: amountForeign,
    exchangeRate: buyRate,
    status: 'COMPLETED',
  });
  
  const wallet = await walletRepository.findByUserId(userId);
  
  return {
    transaction,
    newBalancePLN: wallet.balancePLN,
    newBalanceForeign: wallet[`balance${currency}`],
  };
};

exports.executeSell = async (userId, currency, amount) => {
  if (amount <= 0) {
    throw new AppError('Amount must be greater than 0', 400, 'INVALID_AMOUNT');
  }
  
  const balanceForeign = await walletRepository.getBalance(userId, currency);
  
  if (balanceForeign < amount) {
    throw new AppError(`Insufficient ${currency} balance`, 400, 'INSUFFICIENT_FUNDS');
  }
  
  const rates = await nbpService.fetchCurrentRates();
  const currencyRate = rates.find(r => r.currency === currency);
  
  if (!currencyRate) {
    throw new AppError('Currency not supported', 400, 'INVALID_CURRENCY');
  }
  
  const amountPLN = this.calculateExchange(amount, currencyRate.midRate, 'SELL');
  const sellRate = currencyRate.sellRate;
  
  if (amountPLN < config.exchange.minTransactionPLN) {
    throw new AppError(
      `Minimum transaction value is ${config.exchange.minTransactionPLN} PLN`,
      400,
      'AMOUNT_TOO_LOW'
    );
  }
  
  await walletRepository.updateBalance(userId, currency, -amount);
  await walletRepository.updateBalance(userId, 'PLN', amountPLN);
  
  const transaction = await transactionRepository.create({
    userId,
    type: 'SELL',
    currencyFrom: currency,
    currencyTo: 'PLN',
    amountFrom: amount,
    amountTo: amountPLN,
    exchangeRate: sellRate,
    status: 'COMPLETED',
  });
  
  const wallet = await walletRepository.findByUserId(userId);
  
  return {
    transaction,
    newBalancePLN: wallet.balancePLN,
    newBalanceForeign: wallet[`balance${currency}`],
  };
};

exports.validateTransaction = (userId, currency, amount) => {
  if (!userId || !currency || !amount) {
    return false;
  }
  
  if (amount <= 0) {
    return false;
  }
  
  if (!['EUR', 'USD', 'GBP', 'CHF'].includes(currency)) {
    return false;
  }
  
  return true;
};