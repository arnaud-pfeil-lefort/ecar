'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('engines', 'capacity', {
      type: Sequelize.DECIMAL(3, 1),
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('engines', 'capacity', {
      type: Sequelize.BIGINT,
      allowNull: true,
    });
  }
};
