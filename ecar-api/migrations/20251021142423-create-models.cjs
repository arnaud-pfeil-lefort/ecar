// 20251021142423-create-models.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('models', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(30) },
      phase: { type: Sequelize.INTEGER },
      id_brand: {
        type: Sequelize.BIGINT.UNSIGNED,
        references: { model: 'brands', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      available_colors: { type: Sequelize.JSON },
      images: { type: Sequelize.JSON }
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('models');
  }
};
