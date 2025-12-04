const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
  },
  type: {
    type: DataTypes.ENUM('DEPOSIT', 'BUY', 'SELL'),
    allowNull: false,
  },
  currencyFrom: {
    type: DataTypes.STRING(10),
    allowNull: false,
    field: 'currency_from',
  },
  currencyTo: {
    type: DataTypes.STRING(10),
    allowNull: false,
    field: 'currency_to',
  },
  amountFrom: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
    field: 'amount_from',
  },
  amountTo: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
    field: 'amount_to',
  },
  exchangeRate: {
    type: DataTypes.DECIMAL(10, 4),
    allowNull: true,
    field: 'exchange_rate',
  },
  status: {
    type: DataTypes.ENUM('COMPLETED', 'CANCELLED'),
    allowNull: false,
    defaultValue: 'COMPLETED',
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'created_at',
  },
}, {
  tableName: 'transactions',
  timestamps: false,
  underscored: true,
});

module.exports = Transaction;