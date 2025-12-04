'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('exchange_rates', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      currency: {
        type: Sequelize.STRING(3),
        allowNull: false,
      },
      currency_name: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      rate: {
        type: Sequelize.DECIMAL(10, 4),
        allowNull: false,
      },
      effective_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      source: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: 'NBP',
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Dodaj unique index na currency + effective_date (jeden kurs na walutę na dzień)
    await queryInterface.addIndex('exchange_rates', ['currency', 'effective_date'], {
      unique: true,
      name: 'unique_currency_date',
    });

    // Dodaj index na effective_date dla szybszego sortowania
    await queryInterface.addIndex('exchange_rates', ['effective_date']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('exchange_rates');
  },
};