const Transaction = require('../models/Transaction');
const { Op } = require('sequelize');

exports.create = async (transactionData) => {
  return await Transaction.create(transactionData);
};

exports.findById = async (id) => {
  return await Transaction.findByPk(id);
};

exports.findByUserId = async (userId, filters = {}) => {
  const where = { userId };
  
  if (filters.type) {
    where.type = filters.type;
  }
  
  if (filters.currency) {
    where[Op.or] = [
      { currencyFrom: filters.currency },
      { currencyTo: filters.currency },
    ];
  }
  
  if (filters.from || filters.to) {
    where.createdAt = {};
    if (filters.from) {
      where.createdAt[Op.gte] = new Date(filters.from);
    }
    if (filters.to) {
      where.createdAt[Op.lte] = new Date(filters.to);
    }
  }
  
  const limit = filters.limit || 50;
  const offset = filters.offset || 0;
  
  const { count, rows } = await Transaction.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
  });
  
  return {
    transactions: rows,
    total: count,
    page: Math.floor(offset / limit) + 1,
    limit,
  };
};

exports.updateStatus = async (id, status) => {
  const transaction = await Transaction.findByPk(id);
  if (!transaction) {
    return null;
  }
  return await transaction.update({ status });
};

exports.getTransactionsByType = async (userId, type) => {
  return await Transaction.findAll({
    where: {
      userId,
      type,
    },
    order: [['createdAt', 'DESC']],
  });
};

exports.getTransactionStats = async (userId) => {
  const transactions = await Transaction.findAll({
    where: { userId },
  });
  
  const stats = {
    totalDeposits: 0,
    totalBuys: 0,
    totalSells: 0,
    transactionCount: transactions.length,
  };
  
  transactions.forEach(t => {
    if (t.type === 'DEPOSIT') {
      stats.totalDeposits += parseFloat(t.amountTo);
    } else if (t.type === 'BUY') {
      stats.totalBuys += parseFloat(t.amountFrom);
    } else if (t.type === 'SELL') {
      stats.totalSells += parseFloat(t.amountFrom);
    }
  });
  
  return stats;
};