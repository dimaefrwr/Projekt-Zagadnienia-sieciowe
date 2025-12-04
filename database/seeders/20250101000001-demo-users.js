'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Hashowanie hasła
    const passwordHash = await bcrypt.hash('Test1234!', 10);

    await queryInterface.bulkInsert('users', [
      {
        email: 'jan.kowalski@example.com',
        password_hash: passwordHash,
        first_name: 'Jan',
        last_name: 'Kowalski',
        phone: '+48123456789',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        email: 'anna.nowak@example.com',
        password_hash: passwordHash,
        first_name: 'Anna',
        last_name: 'Nowak',
        phone: '+48987654321',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        email: 'test@example.com',
        password_hash: passwordHash,
        first_name: 'Test',
        last_name: 'User',
        phone: '+48555555555',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('users', null, {});
  },
};