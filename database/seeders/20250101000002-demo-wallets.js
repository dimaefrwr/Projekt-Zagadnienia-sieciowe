'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Pobierz IDs użytkowników
    const users = await queryInterface.sequelize.query(
      'SELECT id FROM users;',
      { type: Sequelize.QueryTypes.SELECT }
    );

    const walletsData = users.map(user => ({
      user_id: user.id,
      balance_pln: 1000.00,
      balance_eur: 50.00,
      balance_usd: 100.00,
      balance_gbp: 0.00,
      balance_chf: 0.00,
      updated_at: new Date(),
    }));

    await queryInterface.bulkInsert('wallets', walletsData);

    // Dodaj przykładowe transakcje dla pierwszego użytkownika
    if (users.length > 0) {
      await queryInterface.bulkInsert('transactions', [
        {
          user_id: users[0].id,
          type: 'DEPOSIT',
          currency_from: 'BANK',
          currency_to: 'PLN',
          amount_from: 1000.00,
          amount_to: 1000.00,
          exchange_rate: 1.0000,
          status: 'COMPLETED',
          created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 dni temu
        },
        {
          user_id: users[0].id,
          type: 'BUY',
          currency_from: 'PLN',
          currency_to: 'EUR',
          amount_from: 215.00,
          amount_to: 50.00,
          exchange_rate: 4.3000,
          status: 'COMPLETED',
          created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 dni temu
        },
        {
          user_id: users[0].id,
          type: 'BUY',
          currency_from: 'PLN',
          currency_to: 'USD',
          amount_from: 410.00,
          amount_to: 100.00,
          exchange_rate: 4.1000,
          status: 'COMPLETED',
          created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 dni temu
        },
      ]);
    }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('transactions', null, {});
    await queryInterface.bulkDelete('wallets', null, {});
  },
};