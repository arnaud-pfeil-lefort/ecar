// 20251021142422-create-brands.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('brands', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(30) },
      description: { type: Sequelize.STRING(200) }, // (sic)
      logo: { type: Sequelize.STRING(255) } // URL vers le logo
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('brands');
  }
};
