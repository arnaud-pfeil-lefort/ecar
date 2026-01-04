// 20251021142425-create-cars.js
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('cars', {
      // 1–1 avec articles : pas d'auto-incrément ici
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        references: { model: 'articles', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      creation_year: { type: Sequelize.DATE },
      phase: { type: Sequelize.STRING(55) },
      color: { type: Sequelize.STRING(55) },
      type: { type: Sequelize.ENUM('suv','sedan','break','convertible','city_car','coupe','other') },
      gearbox: { type: Sequelize.CHAR(1) },   // M/A
      kilometers: { type: Sequelize.BIGINT },
      critair: { type: Sequelize.SMALLINT },  // normalisé en minuscule
      state: { type: Sequelize.ENUM('new','undamaged','good_condition','normal','minors_reparations','damaged') },
      weight: { type: Sequelize.DECIMAL(10,2) }, // en Kg
      doors_amount: { type: Sequelize.SMALLINT },
      places_amount: { type: Sequelize.SMALLINT },
      id_model: {
        type: Sequelize.BIGINT.UNSIGNED,
        references: { model: 'models', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      id_engine: {
        type: Sequelize.BIGINT.UNSIGNED,
        references: { model: 'engines', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('cars');
  }
};
