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
        password: 'hashed_password_admin',
        roles: JSON.stringify(['admin', 'user']),
        created_at: new Date(),
        updated_at: new Date(),
        profile_image: 'https://i.pravatar.cc/150?u=admin',
        address: '1 Admin Street, Tech City'
      },
      {
        id: 2,
        username: 'john_doe',
        email: 'john@example.com',
        password: 'hashed_password_john',
        roles: JSON.stringify(['user']),
        created_at: new Date(),
        updated_at: new Date(),
        profile_image: 'https://i.pravatar.cc/150?u=john',
        address: '42 User Lane, Suburbia'
      },
      {
        id: 3,
        username: 'alice_wonder',
        email: 'alice@example.com',
        password: 'hashed_password_alice',
        roles: JSON.stringify(['user']),
        created_at: new Date(),
        updated_at: new Date(),
        profile_image: 'https://i.pravatar.cc/150?u=alice',
        address: '7 Wonderland Blvd, Dreamtown'
      }
    ]);

    // 2. Brands
    await queryInterface.bulkInsert('brands', [
      { id: 1, name: 'Tesla', description: 'Electric cars manufacturer', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png' },
      { id: 2, name: 'BMW', description: 'German luxury vehicles', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg' },
      { id: 3, name: 'Toyota', description: 'Japanese multinational automotive manufacturer', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_carlogo.svg' },
      { id: 4, name: 'Mercedes-Benz', description: 'German global automotive marque', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg' }
    ]);

    // 3. Models
    await queryInterface.bulkInsert('models', [
      { 
        id: 1, 
        name: 'Model 3', 
        phase: 1, 
        id_brand: 1, 
        available_colors: JSON.stringify(['White', 'Black', 'Red', 'Blue']),
        images: JSON.stringify(['https://example.com/model3_front.jpg', 'https://example.com/model3_side.jpg'])
      }, 
      { 
        id: 2, 
        name: 'X5', 
        phase: 2, 
        id_brand: 2, 
        available_colors: JSON.stringify(['Black', 'Silver', 'White']),
        images: JSON.stringify(['https://example.com/x5_front.jpg', 'https://example.com/x5_rear.jpg'])
      },      
      { 
        id: 3, 
        name: 'Corolla', 
        phase: 12, 
        id_brand: 3, 
        available_colors: JSON.stringify(['White', 'Silver', 'Blue']),
        images: JSON.stringify(['https://example.com/corolla_front.jpg'])
      },
      { 
        id: 4, 
        name: 'C-Class', 
        phase: 5, 
        id_brand: 4, 
        available_colors: JSON.stringify(['Black', 'Grey', 'Silver']),
        images: JSON.stringify(['https://example.com/cclass_front.jpg', 'https://example.com/cclass_interior.jpg'])
      }
    ]);

    // 4. Engines
    await queryInterface.bulkInsert('engines', [
      { id: 1, energy: 'electric', capacity: 0.0, power: 283, torque: 450 },
      { id: 2, energy: 'diesel', capacity: 3.0, power: 265, torque: 620 },
      { id: 3, energy: 'hybrid', capacity: 1.8, power: 122, torque: 142 },
      { id: 4, energy: 'essence', capacity: 4.0, power: 503, torque: 700 }
    ]);

    // 5. Articles (Cars & Accessories)
    await queryInterface.bulkInsert('articles', [
      // Existing Cars
      { id: 1, article_type: 'car', stock: 5, ht_price: 35000.00, ttc_price: 42000.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 2, article_type: 'car', stock: 2, ht_price: 60000.00, ttc_price: 72000.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 3, article_type: 'car', stock: 10, ht_price: 20000.00, ttc_price: 24000.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 6, article_type: 'car', stock: 3, ht_price: 55000.00, ttc_price: 66000.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      
      // New Cars (IDs 101-112)
      { id: 101, article_type: 'car', stock: 1, ht_price: 38000.00, ttc_price: 45600.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 102, article_type: 'car', stock: 1, ht_price: 62000.00, ttc_price: 74400.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 103, article_type: 'car', stock: 1, ht_price: 58000.00, ttc_price: 69600.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 104, article_type: 'car', stock: 1, ht_price: 22000.00, ttc_price: 26400.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 105, article_type: 'car', stock: 1, ht_price: 36000.00, ttc_price: 43200.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 106, article_type: 'car', stock: 1, ht_price: 61000.00, ttc_price: 73200.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 107, article_type: 'car', stock: 1, ht_price: 59000.00, ttc_price: 70800.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 108, article_type: 'car', stock: 1, ht_price: 23000.00, ttc_price: 27600.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 109, article_type: 'car', stock: 1, ht_price: 37000.00, ttc_price: 44400.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 110, article_type: 'car', stock: 1, ht_price: 63000.00, ttc_price: 75600.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 111, article_type: 'car', stock: 1, ht_price: 57000.00, ttc_price: 68400.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 112, article_type: 'car', stock: 1, ht_price: 21000.00, ttc_price: 25200.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },

      // Accessories
      { id: 4, article_type: 'accessory', stock: 50, ht_price: 50.00, ttc_price: 60.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 5, article_type: 'accessory', stock: 100, ht_price: 20.00, ttc_price: 24.00, tva: 20.00, created_at: new Date(), updated_at: new Date() },
      { id: 7, article_type: 'accessory', stock: 15, ht_price: 300.00, ttc_price: 360.00, tva: 20.00, created_at: new Date(), updated_at: new Date() }
    ]);

    // 6. Cars
    await queryInterface.bulkInsert('cars', [
      // Existing Cars
      { id: 1, creation_year: new Date('2023-01-01'), phase: 'Phase 1', color: 'White', type: 'sedan', gearbox: 'A', kilometers: 10000, critair: 0, state: 'good_condition', doors_amount: 4, places_amount: 5, id_model: 1, id_engine: 1, weight: 1800.50 },
      { id: 2, creation_year: new Date('2022-05-15'), phase: 'Phase 2', color: 'Black', type: 'suv', gearbox: 'A', kilometers: 50000, critair: 2, state: 'undamaged', doors_amount: 5, places_amount: 5, id_model: 2, id_engine: 2, weight: 2200.00 },
      { id: 3, creation_year: new Date('2024-01-01'), phase: 'Phase 12', color: 'Silver', type: 'sedan', gearbox: 'M', kilometers: 0, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 3, id_engine: 3, weight: 1400.00 },
      { id: 6, creation_year: new Date('2023-11-20'), phase: 'Phase 5', color: 'Grey', type: 'sedan', gearbox: 'A', kilometers: 5000, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 4, id_engine: 4, weight: 1650.00 },

      // New Cars (IDs 101-112)
      { id: 101, creation_year: new Date('2023-06-01'), phase: 'Phase 1', color: 'Red', type: 'sedan', gearbox: 'A', kilometers: 15000, critair: 0, state: 'good_condition', doors_amount: 4, places_amount: 5, id_model: 1, id_engine: 1, weight: 1800.50 },
      { id: 102, creation_year: new Date('2022-08-15'), phase: 'Phase 2', color: 'Black', type: 'suv', gearbox: 'A', kilometers: 45000, critair: 2, state: 'undamaged', doors_amount: 5, places_amount: 5, id_model: 2, id_engine: 2, weight: 2200.00 },
      { id: 103, creation_year: new Date('2023-03-10'), phase: 'Phase 5', color: 'Silver', type: 'sedan', gearbox: 'A', kilometers: 8000, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 4, id_engine: 4, weight: 1650.00 },
      { id: 104, creation_year: new Date('2024-01-20'), phase: 'Phase 12', color: 'Blue', type: 'sedan', gearbox: 'M', kilometers: 100, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 3, id_engine: 3, weight: 1400.00 },
      { id: 105, creation_year: new Date('2023-02-01'), phase: 'Phase 1', color: 'White', type: 'sedan', gearbox: 'A', kilometers: 20000, critair: 0, state: 'good_condition', doors_amount: 4, places_amount: 5, id_model: 1, id_engine: 1, weight: 1800.50 },
      { id: 106, creation_year: new Date('2022-11-05'), phase: 'Phase 2', color: 'Silver', type: 'suv', gearbox: 'A', kilometers: 30000, critair: 2, state: 'undamaged', doors_amount: 5, places_amount: 5, id_model: 2, id_engine: 2, weight: 2200.00 },
      { id: 107, creation_year: new Date('2023-09-15'), phase: 'Phase 5', color: 'Black', type: 'sedan', gearbox: 'A', kilometers: 12000, critair: 1, state: 'good_condition', doors_amount: 4, places_amount: 5, id_model: 4, id_engine: 4, weight: 1650.00 },
      { id: 108, creation_year: new Date('2024-02-01'), phase: 'Phase 12', color: 'White', type: 'sedan', gearbox: 'M', kilometers: 50, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 3, id_engine: 3, weight: 1400.00 },
      { id: 109, creation_year: new Date('2023-07-20'), phase: 'Phase 1', color: 'Blue', type: 'sedan', gearbox: 'A', kilometers: 18000, critair: 0, state: 'good_condition', doors_amount: 4, places_amount: 5, id_model: 1, id_engine: 1, weight: 1800.50 },
      { id: 110, creation_year: new Date('2022-04-10'), phase: 'Phase 2', color: 'White', type: 'suv', gearbox: 'A', kilometers: 55000, critair: 2, state: 'good_condition', doors_amount: 5, places_amount: 5, id_model: 2, id_engine: 2, weight: 2200.00 },
      { id: 111, creation_year: new Date('2023-12-01'), phase: 'Phase 5', color: 'Grey', type: 'sedan', gearbox: 'A', kilometers: 2000, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 4, id_engine: 4, weight: 1650.00 },
      { id: 112, creation_year: new Date('2024-03-01'), phase: 'Phase 12', color: 'Silver', type: 'sedan', gearbox: 'M', kilometers: 0, critair: 1, state: 'new', doors_amount: 4, places_amount: 5, id_model: 3, id_engine: 3, weight: 1400.00 }
    ]);

    // 7. Accessories
    await queryInterface.bulkInsert('accessories', [
      { id: 4, name: 'Floor Mats', slug: 'floor-mats', description: 'High quality floor mats' },
      { id: 5, name: 'Air Freshener', slug: 'air-freshener', description: 'Pine scent' },
      { id: 7, name: 'Roof Box', slug: 'roof-box', description: '400L storage capacity' }
    ]);

    // 8. Posts
    await queryInterface.bulkInsert('posts', [
      // Existing Posts
      {
        id: 1,
        title: 'Tesla Model 3 Available Now',
        description: 'Get your hands on the latest Model 3 with low mileage.',
        is_feature: true,
        is_visible: true,
        id_article: 1,
        images: JSON.stringify(['https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        title: 'Luxury SUV for Family',
        description: 'BMW X5 in perfect condition.',
        is_feature: false,
        is_visible: true,
        id_article: 2,
        images: JSON.stringify(['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        title: 'Sporty Mercedes C-Class',
        description: 'Experience the power of the V8 engine.',
        is_feature: true,
        is_visible: true,
        id_article: 6,
        images: JSON.stringify(['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },

      // New Posts (IDs 101-112)
      {
        id: 101,
        title: 'Tesla Model 3 Red Performance',
        description: 'Stunning red Tesla Model 3 with performance package. Low mileage and excellent condition.',
        is_feature: true,
        is_visible: true,
        id_article: 101,
        images: JSON.stringify(['https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 102,
        title: 'BMW X5 Black Edition',
        description: 'Black on black BMW X5. Fully loaded with all options. Perfect for city and off-road.',
        is_feature: true,
        is_visible: true,
        id_article: 102,
        images: JSON.stringify(['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 103,
        title: 'Mercedes C-Class Silver',
        description: 'Elegant silver Mercedes C-Class. Smooth ride and luxurious interior.',
        is_feature: false,
        is_visible: true,
        id_article: 103,
        images: JSON.stringify(['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 104,
        title: 'Toyota Corolla Hybrid Blue',
        description: 'Fuel efficient and reliable Toyota Corolla Hybrid in a beautiful blue color.',
        is_feature: false,
        is_visible: true,
        id_article: 104,
        images: JSON.stringify(['https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 105,
        title: 'Tesla Model 3 White Standard',
        description: 'Clean white Tesla Model 3. Great range and autopilot features included.',
        is_feature: true,
        is_visible: true,
        id_article: 105,
        images: JSON.stringify(['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 106,
        title: 'BMW X5 Silver Family SUV',
        description: 'Spacious silver BMW X5. Ideal for family trips with plenty of cargo space.',
        is_feature: false,
        is_visible: true,
        id_article: 106,
        images: JSON.stringify(['https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 107,
        title: 'Mercedes C-Class Black Sport',
        description: 'Sporty black Mercedes C-Class with AMG styling package.',
        is_feature: true,
        is_visible: true,
        id_article: 107,
        images: JSON.stringify(['https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 108,
        title: 'Toyota Corolla White Daily Driver',
        description: 'Reliable white Toyota Corolla. Low maintenance costs and great fuel economy.',
        is_feature: false,
        is_visible: true,
        id_article: 108,
        images: JSON.stringify(['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 109,
        title: 'Tesla Model 3 Blue Long Range',
        description: 'Long range blue Tesla Model 3. Travel further with confidence.',
        is_feature: true,
        is_visible: true,
        id_article: 109,
        images: JSON.stringify(['https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 110,
        title: 'BMW X5 White Luxury',
        description: 'Pristine white BMW X5 with premium leather interior.',
        is_feature: false,
        is_visible: true,
        id_article: 110,
        images: JSON.stringify(['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 111,
        title: 'Mercedes C-Class Grey Executive',
        description: 'Executive grey Mercedes C-Class. Perfect for business professionals.',
        is_feature: false,
        is_visible: true,
        id_article: 111,
        images: JSON.stringify(['https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 112,
        title: 'Toyota Corolla Silver Commuter',
        description: 'Silver Toyota Corolla. The ultimate commuter car.',
        is_feature: false,
        is_visible: true,
        id_article: 112,
        images: JSON.stringify(['https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80']),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

    // 9. Orders
    await queryInterface.bulkInsert('orders', [
      { id: 1, id_user: 2, date_transaction: new Date('2025-01-15'), ttc_price: 42060.00, ht_price: 35050.00, tva: 20.00 },
      { id: 2, id_user: 3, date_transaction: new Date('2025-02-20'), ttc_price: 360.00, ht_price: 300.00, tva: 20.00 }
    ]);

    // 10. Order Details
    await queryInterface.bulkInsert('order_details', [
      { id_order: 1, id_article: 1, quantity: 1 }, // Car (Tesla)
      { id_order: 1, id_article: 4, quantity: 1 }, // Accessory (Mats)
      { id_order: 2, id_article: 7, quantity: 1 }  // Accessory (Roof Box)
    ]);

    // 11. User Favorites
    await queryInterface.bulkInsert('user_favorites', [
      { id_user: 2, id_article: 2 }, // John likes BMW
      { id_user: 3, id_article: 6 }, // Alice likes Mercedes
      { id_user: 3, id_article: 1 }  // Alice likes Tesla
    ]);
  },

  async down (queryInterface, Sequelize) {
    // Delete in reverse order of dependencies
    await queryInterface.bulkDelete('user_favorites', null, {});
    await queryInterface.bulkDelete('order_details', null, {});
    await queryInterface.bulkDelete('orders', null, {});
    await queryInterface.bulkDelete('posts', null, {});
    await queryInterface.bulkDelete('accessories', null, {});
    await queryInterface.bulkDelete('cars', null, {});
    await queryInterface.bulkDelete('articles', null, {});
    await queryInterface.bulkDelete('engines', null, {});
    await queryInterface.bulkDelete('models', null, {});
    await queryInterface.bulkDelete('brands', null, {});
    await queryInterface.bulkDelete('users', null, {});
  }
};
