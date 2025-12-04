const ExchangeRate = require('../models/ExchangeRate');
const { Op } = require('sequelize');

exports.save = async (rateData) => {
  const [rate, created] = await ExchangeRate.findOrCreate({
    where: {
      currency: rateData.currency,
      effectiveDate: rateData.effectiveDate,
    },
    defaults: rateData,
  });
  
  if (!created) {
    await rate.update(rateData);
  }
  
  return rate;
};

exports.findByDate = async (date) => {
  return await ExchangeRate.findAll({
    where: {
      effectiveDate: date,
    },
    order: [['currency', 'ASC']],
  });
};

exports.findLatest = async () => {
  const latestDate = await ExchangeRate.max('effectiveDate');
  
  if (!latestDate) {
    return [];
  }
  
  return await this.findByDate(latestDate);
};

exports.findByCurrencyAndDateRange = async (currency, fromDate, toDate) => {
  return await ExchangeRate.findAll({
    where: {
      currency,
      effectiveDate: {
        [Op.between]: [fromDate, toDate],
      },
    },
    order: [['effectiveDate', 'DESC']],
  });
};

exports.findByCurrency = async (currency, limit = 30) => {
  return await ExchangeRate.findAll({
    where: { currency },
    order: [['effectiveDate', 'DESC']],
    limit,
  });
};

exports.deleteOldRates = async (daysToKeep = 90) => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
  
  return await ExchangeRate.destroy({
    where: {
      effectiveDate: {
        [Op.lt]: cutoffDate,
      },
    },
  });
};
