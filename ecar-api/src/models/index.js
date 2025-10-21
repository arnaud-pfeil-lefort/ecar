import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const {
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_PORT
} = process.env;

export const sequelize = new Sequelize(
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  {
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'mysql',
    logging: false
  }
);

export async function initDB() {
  await sequelize.authenticate();
  console.log('Database connection has been established successfully.');
}

// Import models and register associations
import Engine from './engine.model.js';
import Animal from './animal.model.js';
import User from './users.model.js';
import PostImage from './post_images.model.js';
import Car from './cars.model.js';
import Brand from './brands.model.js';
import CarModel from './models.model.js';
import Post from './posts.model.js';
import Accessory from './accessories.model.js';
import Article from './articles.model.js';
import Order from './orders.model.js';
import OrderDetail from './order_details.model.js';
import UserFavorite from './user_favorites.model.js';

// Associations based on provided ALTER TABLE statements and reasonable relations
// A Post has many PostImages
Post.hasMany(PostImage, { foreignKey: 'id_post', sourceKey: 'id' });
PostImage.belongsTo(Post, { foreignKey: 'id_post', targetKey: 'id' });

// Article -> Car (article.id references cars.id)
Car.hasOne(Article, { foreignKey: 'id', sourceKey: 'id' });
Article.belongsTo(Car, { foreignKey: 'id', targetKey: 'id' });

// CarModel relation: models.id references cars.id_model (interpreted as Car belongsTo CarModel)
CarModel.hasMany(Car, { foreignKey: 'id_model', sourceKey: 'id' });
Car.belongsTo(CarModel, { foreignKey: 'id_model', targetKey: 'id' });

// Engine <-> Car: cars.engine references engines.id
Engine.hasMany(Car, { foreignKey: 'engine', sourceKey: 'id' });
Car.belongsTo(Engine, { foreignKey: 'engine', targetKey: 'id' });

// Brand <-> CarModel: models.id_brand references brands.id
Brand.hasMany(CarModel, { foreignKey: 'id_brand', sourceKey: 'id' });
CarModel.belongsTo(Brand, { foreignKey: 'id_brand', targetKey: 'id' });

// Article <-> Post: posts.id_article references articles.id
Article.hasMany(Post, { foreignKey: 'id_article', sourceKey: 'id' });
Post.belongsTo(Article, { foreignKey: 'id_article', targetKey: 'id' });

// Article <-> Accessory (shared PK style): articles.id references accessories.id (one-to-one)
Accessory.hasOne(Article, { foreignKey: 'id', sourceKey: 'id' });
Article.belongsTo(Accessory, { foreignKey: 'id', targetKey: 'id' });

// User <-> Order: orders.id_user references users.id
User.hasMany(Order, { foreignKey: 'id_user', sourceKey: 'id' });
Order.belongsTo(User, { foreignKey: 'id_user', targetKey: 'id' });

// Article <-> OrderDetail: order_details.id_article references articles.id
Article.hasMany(OrderDetail, { foreignKey: 'id_article', sourceKey: 'id' });
OrderDetail.belongsTo(Article, { foreignKey: 'id_article', targetKey: 'id' });

// Order <-> OrderDetail: order_details.id_order references orders.id
Order.hasMany(OrderDetail, { foreignKey: 'id_order', sourceKey: 'id' });
OrderDetail.belongsTo(Order, { foreignKey: 'id_order', targetKey: 'id' });

// User <-> UserFavorite: user_favorites.id_user references users.id
User.hasMany(UserFavorite, { foreignKey: 'id_user', sourceKey: 'id' });
UserFavorite.belongsTo(User, { foreignKey: 'id_user', targetKey: 'id' });

// Article <-> UserFavorite: user_favorites.id_article references articles.id
Article.hasMany(UserFavorite, { foreignKey: 'id_article', sourceKey: 'id' });
UserFavorite.belongsTo(Article, { foreignKey: 'id_article', targetKey: 'id' });

export {
  Engine,
  Animal,
  User,
  PostImage,
  Car,
  Brand,
  CarModel,
  Post,
  Accessory,
  Article,
  Order,
  OrderDetail,
  UserFavorite
};

// 'use strict';

// const fs = require('fs');
// const path = require('path');
// const Sequelize = require('sequelize');
// const process = require('process');
// const basename = path.basename(__filename);
// const env = process.env.NODE_ENV || 'development';
// const config = require(__dirname + '/../config/config.json')[env];
// const db = {};

// let sequelize;
// if (config.use_env_variable) {
//   sequelize = new Sequelize(process.env[config.use_env_variable], config);
// } else {
//   sequelize = new Sequelize(config.database, config.username, config.password, config);
// }

// fs
//   .readdirSync(__dirname)
//   .filter(file => {
//     return (
//       file.indexOf('.') !== 0 &&
//       file !== basename &&
//       file.slice(-3) === '.js' &&
//       file.indexOf('.test.js') === -1
//     );
//   })
//   .forEach(file => {
//     const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
//     db[model.name] = model;
//   });

// Object.keys(db).forEach(modelName => {
//   if (db[modelName].associate) {
//     db[modelName].associate(db);
//   }
// });

// db.sequelize = sequelize;
// db.Sequelize = Sequelize;

// module.exports = db;
