// 20251021142426-create-posts.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('posts', {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      title: { type: Sequelize.STRING(55) },
      description: { type: Sequelize.STRING(55) },
      created_at: { type: Sequelize.DATE },
      updated_at: { type: Sequelize.DATE },
      is_feature: { type: Sequelize.BOOLEAN },
      is_visible: { type: Sequelize.BOOLEAN },
      id_article: {
        type: Sequelize.BIGINT.UNSIGNED,
        references: { model: 'articles', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      images : { type: Sequelize.JSON }
    });
  },

  async down (queryInterface) {
    await queryInterface.dropTable('posts');
  }
};
