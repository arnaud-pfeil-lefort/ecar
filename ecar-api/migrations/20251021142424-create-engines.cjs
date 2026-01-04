// 20251021142424-create-engines.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('engines', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      energy: { type: Sequelize.ENUM('essence','diesel','hybrid','electric','other') },
      capacity: { type: Sequelize.BIGINT },  // litres
      power: { type: Sequelize.BIGINT },     // ch
      torque: { type: Sequelize.BIGINT }     // Nm
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('engines');
  }
};
