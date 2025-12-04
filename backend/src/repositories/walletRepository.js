const Wallet = require('../models/Wallet');
const { sequelize } = require('../models');

exports.create = async (userId) => {
  return await Wallet.create({
    userId,
    balancePLN: 0.00,
    balanceEUR: 0.00,
    balanceUSD: 0.00,
    balanceGBP: 0.00,
    balanceCHF: 0.00,
  });
};

exports.findByUserId = async (userId) => {
  return await Wallet.findOne({
    where: { userId },
  });
};

exports.updateBalance = async (userId, currency, amount) => {
  const wallet = await this.findByUserId(userId);
  if (!wallet) {
    throw new Error('Wallet not found');
  }
  
  const balanceField = `balance${currency}`;
  const currentBalance = parseFloat(wallet[balanceField]) || 0;
  const newBalance = currentBalance + amount;
  
  if (newBalance < 0) {
    throw new Error('Insufficient funds');
  }
  
  await wallet.update({
    [balanceField]: newBalance,
    updatedAt: new Date(),
  });
  
  return await this.findByUserId(userId);
};

exports.getBalance = async (userId, currency) => {
  const wallet = await this.findByUserId(userId);
  if (!wallet) {
    return 0;
  }
  
  const balanceField = `balance${currency}`;
  return parseFloat(wallet[balanceField]) || 0;
};

exports.getAllBalances = async (userId) => {
  const wallet = await this.findByUserId(userId);
  if (!wallet) {
    return null;
  }
  
  return {
    PLN: parseFloat(wallet.balancePLN),
    EUR: parseFloat(wallet.balanceEUR),
    USD: parseFloat(wallet.balanceUSD),
    GBP: parseFloat(wallet.balanceGBP),
    CHF: parseFloat(wallet.balanceCHF),
  };
};