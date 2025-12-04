const exchangeService = require('../services/exchangeService');

exports.getCurrencies = async (req, res, next) => {
  try {
    const rates = await exchangeService.getCurrentRates();
    
    res.status(200).json({
      success: true,
      data: {
        rates,
        lastUpdate: new Date(),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getHistoricalRates = async (req, res, next) => {
  try {
    const { currency, from, to } = req.query;
    
    const rates = await exchangeService.getHistoricalRates(currency, from, to);
    
    res.status(200).json({
      success: true,
      data: {
        currency,
        rates,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.buyForeignCurrency = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { currency, amountPLN } = req.body;
    
    const result = await exchangeService.executeBuy(userId, currency, amountPLN);
    
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.sellForeignCurrency = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { currency, amount } = req.body;
    
    const result = await exchangeService.executeSell(userId, currency, amount);
    
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};