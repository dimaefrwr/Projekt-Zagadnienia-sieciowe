'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('transactions', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      type: {
        type: Sequelize.ENUM('DEPOSIT', 'BUY', 'SELL'),
        allowNull: false,
      },
      currency_from: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      currency_to: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      amount_from: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false,
      },
      amount_to: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false,
      },
      exchange_rate: {
        type: Sequelize.DECIMAL(10, 4),
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM('COMPLETED', 'CANCELLED'),
        allowNull: false,
        defaultValue: 'COMPLETED',
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Dodaj indexy dla szybszego wyszukiwania
    await queryInterface.addIndex('transactions', ['user_id']);
    await queryInterface.addIndex('transactions', ['type']);
    await queryInterface.addIndex('transactions', ['created_at']);
    await queryInterface.addIndex('transactions', ['user_id', 'created_at']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('transactions');
  },
};