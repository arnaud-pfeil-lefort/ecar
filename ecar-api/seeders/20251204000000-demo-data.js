'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // 1. Users
    await queryInterface.bulkInsert('users', [
      {
        id: 1,
        username: 'admin',
        email: 'admin@ecar.com',
        password: 'hashed_password_admin', // In a real app, this should be hashed
        roles: JSON.stringify(['admin', 'user']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        username: 'john_doe',
        email: 'john@example.com',
        password: 'hashed_password_john',
        roles: JSON.stringify(['user']),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // 2. Brands
    await queryInterface.bulkInsert('brands', [
      { id: 1, name: 'Tesla', decription: 'Electric cars manufacturer' }, // Note the typo 'decription'
      { id: 2, name: 'BMW', decription: 'German luxury vehicles' },
      { id: 3, name: 'Toyota', decription: 'Japanese multinational automotive manufacturer' }
    ]);

    // 3. Models
    await queryInterface.bulkInsert('models', [
      { id: 1, name: 'Model 3', phase: 1, id_brand: 1, available_colors: JSON.stringify(['White', 'Black', 'Red', 'Blue']) }, 
      { id: 2, name: 'X5', phase: 2, id_brand: 2, available_colors: JSON.stringify(['Black', 'Silver', 'White']) },      
      { id: 3, name: 'Corolla', phase: 12, id_brand: 3, available_colors: JSON.stringify(['White', 'Silver', 'Blue']) } 
    ]);

    // 4. Engines
    await queryInterface.bulkInsert('engines', [
      { id: 1, energy: 'electric', capacity: 0.0, power: 283, torque: 450 },
      { id: 2, energy: 'diesel', capacity: 3.0, power: 265, torque: 620 },
      { id: 3, energy: 'hybrid', capacity: 1.8, power: 122, torque: 142 }
    ]);

    // 5. Articles (Cars & Accessories)
    await queryInterface.bulkInsert('articles', [
      { id: 1, article_type: 'car', stock: 5, ht_price: 35000.00, ttc_price: 42000.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 2, article_type: 'car', stock: 2, ht_price: 60000.00, ttc_price: 72000.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 3, article_type: 'car', stock: 10, ht_price: 20000.00, ttc_price: 24000.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 4, article_type: 'accessory', stock: 50, ht_price: 50.00, ttc_price: 60.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 5, article_type: 'accessory', stock: 100, ht_price: 20.00, ttc_price: 24.00, tva: 20.00, created_at: new Date(), updated_at: new Date() }
    ]);

    // 6. Cars
    // Note: 'engine' column name matches the migration, not 'id_engine'
    await queryInterface.bulkInsert('cars', [
      { id: 1, creation_year: new Date('2023-01-01'), phase: 'Phase 1', color: 'White', type: 'sedan', gearbox: 'A', kilometers: 10000, critair: 0, state: 'good_condition', doors_amount: 4, places_amount: 5, id_model: 1, id_engine: 1, weight: 1800.50 },
      { id: 2, creation_year: new Date('2022-05-15'), phase: 'Phase 2', color: 'Black', type: 'suv', gearbox: 'A', kilometers: 50000, critair: 2, state: 'undamaged', doors_amount: 5, places_amount: 5, id_model: 2, id_engine: 2, weight: 2200.00 },
      { id: 3, creation_year: new Date('2024-01-01'), phase: 'Phase 12', color: 'Silver', type: 'sedan', gearbox: 'M', kilometers: 0, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 3, id_engine: 3, weight: 1400.00 }
    ]);

    // 7. Accessories
    await queryInterface.bulkInsert('accessories', [
      { id: 4, name: 'Floor Mats', slug: 'floor-mats', description: 'High quality floor mats', image: JSON.stringify(['http://example.com/mat.jpg']) },
      { id: 5, name: 'Air Freshener', slug: 'air-freshener', description: 'Pine scent', image: JSON.stringify(['http://example.com/scent.jpg']) }
    ]);

    // 8. Orders
    await queryInterface.bulkInsert('orders', [
      { id: 1, id_user: 2, date_transaction: new Date(), ttc_price: 42060.00, ht_price: 35050.00, tva: 20.00 }
    ]);

    // 9. Order Details
    await queryInterface.bulkInsert('order_details', [
      { id_order: 1, id_article: 1, quantity: 1 }, // Car
      { id_order: 1, id_article: 4, quantity: 1 }  // Accessory
    ]);
  },

  async down (queryInterface, Sequelize) {
    // Delete in reverse order of dependencies
    await queryInterface.bulkDelete('order_details', null, {});
    await queryInterface.bulkDelete('orders', null, {});
    await queryInterface.bulkDelete('accessories', null, {});
    await queryInterface.bulkDelete('cars', null, {});
    await queryInterface.bulkDelete('articles', null, {});
    await queryInterface.bulkDelete('engines', null, {});
    await queryInterface.bulkDelete('models', null, {});
    await queryInterface.bulkDelete('brands', null, {});
    await queryInterface.bulkDelete('users', null, {});
  }
};
