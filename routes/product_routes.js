import express from 'express';

import upload from '../middlewares/multer.js';
import {
	createProduct,
	getAllProducts,
	getProductById,
	updateProduct,
	deleteProduct
} from '../controllers/product_controller.js';

const router = express.Router();


router.post('/', upload.any(), createProduct);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;
