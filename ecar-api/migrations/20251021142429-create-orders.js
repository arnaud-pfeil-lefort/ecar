// 20251021142429-create-orders.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('orders', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      id_user: {
        type: Sequelize.BIGINT.UNSIGNED,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      date_transaction: { type: Sequelize.DATE },
      ttc_price: { type: Sequelize.DECIMAL(10,2) },
      ht_price: { type: Sequelize.DECIMAL(10,2) },
      tva: { type: Sequelize.DECIMAL(10,2) }
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('orders');
  }
};
