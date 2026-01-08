import express from 'express';

import * as usersCtrl from '../../controllers/v2/users.controller.js';
import * as postsCtrl from '../../controllers/v2/posts.controller.js';
import * as carsCtrl from '../../controllers/v2/cars.controller.js';
import * as brandsCtrl from '../../controllers/v2/brands.controller.js';
import * as modelsCtrl from '../../controllers/v2/models.controller.js';
import * as accessoriesCtrl from '../../controllers/v2/accessories.controller.js';
import * as articlesCtrl from '../../controllers/v2/articles.controller.js';
import * as ordersCtrl from '../../controllers/v2/orders.controller.js';
import * as orderDetailsCtrl from '../../controllers/v2/order_details.controller.js';
import * as userFavoritesCtrl from '../../controllers/v2/user_favorites.controller.js';
import * as enginesCtrl from '../../controllers/v2/engines.controller.js';

const router = express.Router();

// Auth
router.post('/auth/login', usersCtrl.login);
router.post('/auth/register', usersCtrl.register);

// Users
router.get('/users', usersCtrl.getUsers);
router.get('/users/:id', usersCtrl.getUser);
router.post('/users', usersCtrl.createUser);
router.put('/users/:id', usersCtrl.updateUser);
router.delete('/users/:id', usersCtrl.deleteUser);

// Posts
router.get('/posts', postsCtrl.getPosts);
router.get('/posts/:id', postsCtrl.getPost);
router.post('/posts', postsCtrl.createPost);
router.put('/posts/:id', postsCtrl.updatePost);
router.delete('/posts/:id', postsCtrl.deletePost);

// Cars
router.get('/cars', carsCtrl.getCars);
router.get('/cars/:id', carsCtrl.getCar);
router.post('/cars', carsCtrl.createCar);
router.put('/cars/:id', carsCtrl.updateCar);
router.delete('/cars/:id', carsCtrl.deleteCar);

// Brands
router.get('/brands', brandsCtrl.getBrands);
router.get('/brands/:id', brandsCtrl.getBrand);
router.post('/brands', brandsCtrl.createBrand);
router.put('/brands/:id', brandsCtrl.updateBrand);
router.delete('/brands/:id', brandsCtrl.deleteBrand);

// Models
router.get('/models', modelsCtrl.getModels);
router.get('/models/:id', modelsCtrl.getModel);
router.post('/models', modelsCtrl.createModel);
router.put('/models/:id', modelsCtrl.updateModel);
router.delete('/models/:id', modelsCtrl.deleteModel);

// Accessories
router.get('/accessories', accessoriesCtrl.getAccessories);
router.get('/accessories/:id', accessoriesCtrl.getAccessory);
router.post('/accessories', accessoriesCtrl.createAccessory);
router.put('/accessories/:id', accessoriesCtrl.updateAccessory);
router.delete('/accessories/:id', accessoriesCtrl.deleteAccessory);

// Articles
router.get('/articles', articlesCtrl.getArticles);
router.get('/articles/:id', articlesCtrl.getArticle);
router.post('/articles', articlesCtrl.createArticle);
router.put('/articles/:id', articlesCtrl.updateArticle);
router.delete('/articles/:id', articlesCtrl.deleteArticle);

// Orders
router.get('/orders', ordersCtrl.getOrders);
router.get('/orders/:id', ordersCtrl.getOrder);
router.post('/orders', ordersCtrl.createOrder);
router.put('/orders/:id', ordersCtrl.updateOrder);
router.delete('/orders/:id', ordersCtrl.deleteOrder);

// Order details (composite)
router.get('/order_details', orderDetailsCtrl.getOrderDetails);
router.get('/order_details/:id_article/:id_order', orderDetailsCtrl.getOrderDetail);
router.post('/order_details', orderDetailsCtrl.createOrderDetail);
router.put('/order_details/:id_article/:id_order', orderDetailsCtrl.updateOrderDetail);
router.delete('/order_details/:id_article/:id_order', orderDetailsCtrl.deleteOrderDetail);

// User favorites (composite)
router.get('/user_favorites', userFavoritesCtrl.getUserFavorites);
router.get('/user_favorites/user/:id_user', userFavoritesCtrl.getUserFavoritesByUser);
router.get('/user_favorites/:id_user/:id_article', userFavoritesCtrl.getUserFavorite);
router.post('/user_favorites', userFavoritesCtrl.createUserFavorite);
router.delete('/user_favorites/:id_user/:id_article', userFavoritesCtrl.deleteUserFavorite);

// Engines
router.get('/engines', enginesCtrl.getEngines);
router.get('/engines/:id', enginesCtrl.getEngine);
router.post('/engines', enginesCtrl.createEngine);
router.put('/engines/:id', enginesCtrl.updateEngine);
router.delete('/engines/:id', enginesCtrl.deleteEngine);

export default router;