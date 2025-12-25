import express from 'express';
import productController from '../controllers/productController.js';

const router = express.Router();


router.get('/', productController.getProducts);


router.get('/search', productController.searchProducts);


router.get('/categories', productController.getCategories);


router.get('/:id', productController.getProduct);

export default router;
