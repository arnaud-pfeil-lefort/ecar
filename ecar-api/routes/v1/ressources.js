import express from 'express';
import cors from 'cors';

import * as usersCtrl from '../../controllers/users.controller.js';
import * as postsCtrl from '../../controllers/posts.controller.js';
import * as postImagesCtrl from '../../controllers/post_images.controller.js';
import * as carsCtrl from '../../controllers/cars.controller.js';
import * as brandsCtrl from '../../controllers/brands.controller.js';
import * as modelsCtrl from '../../controllers/models.controller.js';
import * as accessoriesCtrl from '../../controllers/accessories.controller.js';
import * as articlesCtrl from '../../controllers/articles.controller.js';
import * as ordersCtrl from '../../controllers/orders.controller.js';
import * as orderDetailsCtrl from '../../controllers/order_details.controller.js';
import * as userFavoritesCtrl from '../../controllers/user_favorites.controller.js';
import * as enginesCtrl from '../../controllers/engines.controller.js';

const router = express.Router();
router.use(cors());


// Users
router.get('/users', usersCtrl.getUsers);
router.get('/users/:id', usersCtrl.getUser);
router.post('/users', usersCtrl.createUser);

// Posts
router.get('/posts', postsCtrl.getPosts);
router.get('/posts/:id', postsCtrl.getPost);
router.post('/posts', postsCtrl.createPost);

// Post images
router.get('/post_images', postImagesCtrl.getPostImages);
router.get('/post_images/:id', postImagesCtrl.getPostImage);
router.post('/post_images', postImagesCtrl.createPostImage);

// Cars
router.get('/cars', carsCtrl.getCars);
router.get('/cars/:id', carsCtrl.getCar);
router.post('/cars', carsCtrl.createCar);

// Brands
router.get('/brands', brandsCtrl.getBrands);
router.get('/brands/:id', brandsCtrl.getBrand);
router.post('/brands', brandsCtrl.createBrand);

// Models
router.get('/models', modelsCtrl.getModels);
router.get('/models/:id', modelsCtrl.getModel);
router.post('/models', modelsCtrl.createModel);

// Accessories
router.get('/accessories', accessoriesCtrl.getAccessories);
router.get('/accessories/:id', accessoriesCtrl.getAccessory);
router.post('/accessories', accessoriesCtrl.createAccessory);

// Articles
router.get('/articles', articlesCtrl.getArticles);
router.get('/articles/:id', articlesCtrl.getArticle);
router.post('/articles', articlesCtrl.createArticle);

// Orders
router.get('/orders', ordersCtrl.getOrders);
router.get('/orders/:id', ordersCtrl.getOrder);
router.post('/orders', ordersCtrl.createOrder);

// Order details (composite)
router.get('/order_details', orderDetailsCtrl.getOrderDetails);
router.get('/order_details/:id_article/:id_order', orderDetailsCtrl.getOrderDetail);
router.post('/order_details', orderDetailsCtrl.createOrderDetail);

// User favorites (composite)
router.get('/user_favorites', userFavoritesCtrl.getUserFavorites);
router.get('/user_favorites/:id_user/:id_article', userFavoritesCtrl.getUserFavorite);
router.post('/user_favorites', userFavoritesCtrl.createUserFavorite);

// Engines
router.get('/engines', enginesCtrl.getEngines);
router.get('/engines/:id', enginesCtrl.getEngine);
router.post('/engines', enginesCtrl.createEngine);

export default router;
