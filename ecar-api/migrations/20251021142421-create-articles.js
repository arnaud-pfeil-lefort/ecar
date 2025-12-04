// 20251021142421-create-articles.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('articles', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      article_type: { type: Sequelize.ENUM('car','accessory'), allowNull: false },
      created_at: { type: Sequelize.DATE },
      updated_at: { type: Sequelize.DATE },
      stock: { type: Sequelize.BIGINT },
      ht_price: { type: Sequelize.DECIMAL(10,2) },
      ttc_price: { type: Sequelize.DECIMAL(10,2) },
      tva: { type: Sequelize.DECIMAL(10,2) }
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('articles');
    // (MySQL/MariaDB: dropping table is enough for ENUM cleanup)
  }
};
