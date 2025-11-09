'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      username: { type: Sequelize.STRING(55) },
      email: { type: Sequelize.STRING(55) },
      password: { type: Sequelize.STRING(55) },
      created_at: { type: Sequelize.DATE },
      updated_at: { type: Sequelize.DATE },
      profile_image: { type: Sequelize.STRING(255) },
      roles: { type: Sequelize.JSON }, // json_array
      address: { type: Sequelize.STRING(100) } // (sic)
    });
  },
  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  }
};
