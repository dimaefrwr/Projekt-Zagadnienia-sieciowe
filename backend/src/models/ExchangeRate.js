const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ExchangeRate = sequelize.define('ExchangeRate', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  currency: {
    type: DataTypes.STRING(3),
    allowNull: false,
  },
  currencyName: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'currency_name',
  },
  rate: {
    type: DataTypes.DECIMAL(10, 4),
    allowNull: false,
  },
  effectiveDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    field: 'effective_date',
  },
  source: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'NBP',
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'created_at',
  },
}, {
  tableName: 'exchange_rates',
  timestamps: false,
  underscored: true,
  indexes: [
    {
      unique: true,
      fields: ['currency', 'effective_date'],
    },
  ],
});

module.exports = ExchangeRate;