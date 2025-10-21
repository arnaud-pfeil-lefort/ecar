// 20251021142427-create-post_images.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('post_images', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      id_post: {
        type: Sequelize.BIGINT.UNSIGNED,
        references: { model: 'posts', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      url: { type: Sequelize.STRING(255) }
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('post_images');
  }
};
