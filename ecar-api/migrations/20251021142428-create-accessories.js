// 20251021142428-create-accessories.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('accessories', {
      // 1–1 avec articles : pas d'auto-incrément ici
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        references: { model: 'articles', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      name: { type: Sequelize.STRING(55) },
      slug: { type: Sequelize.STRING(55) },
      description: { type: Sequelize.STRING(55) },
      image: { type: Sequelize.JSON } // json array d'URLs
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('accessories');
  }
};
