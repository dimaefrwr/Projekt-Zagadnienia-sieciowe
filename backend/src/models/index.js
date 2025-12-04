const sequelize = require('../config/database');
const User = require('./User');
const Wallet = require('./Wallet');
const Transaction = require('./Transaction');
const ExchangeRate = require('./ExchangeRate');

// Relacje między modelami

// User <-> Wallet (1:1)
User.hasOne(Wallet, {
  foreignKey: 'userId',
  as: 'wallet',
  onDelete: 'CASCADE',
});

Wallet.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// User <-> Transaction (1:N)
User.hasMany(Transaction, {
  foreignKey: 'userId',
  as: 'transactions',
  onDelete: 'CASCADE',
});

Transaction.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

module.exports = {
  sequelize,
  User,
  Wallet,
  Transaction,
  ExchangeRate,
};