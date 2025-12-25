import express from 'express';
import storeController from '../controllers/storeController.js';

const router = express.Router();


router.get('/', storeController.getStores);


router.get('/nearest', storeController.getNearestStore);

export default router;
