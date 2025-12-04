const nbpService = require('../services/nbpService');

exports.getCurrentRates = async (req, res, next) => {
  try {
    const rates = await nbpService.fetchCurrentRates();
    
    res.status(200).json({
      success: true,
      data: {
        rates,
        source: 'NBP',
        lastUpdate: new Date(),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getHistoricalRates = async (req, res, next) => {
  try {
    const { from, to } = req.query;
    
    if (!from || !to) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Parameters "from" and "to" are required (YYYY-MM-DD)',
        },
      });
    }
    
    const rates = await nbpService.fetchHistoricalRates(from, to);
    
    res.status(200).json({
      success: true,
      data: {
        rates,
        period: { from, to },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getRateByDate = async (req, res, next) => {
  try {
    const { date } = req.params;
    
    const rate = await nbpService.fetchRateByDate(date);
    
    res.status(200).json({
      success: true,
      data: rate,
    });
  } catch (error) {
    next(error);
  }
};