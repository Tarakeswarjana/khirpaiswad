import express from 'express';
import { body } from 'express-validator';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validator';

const router = express.Router();

// Get all products (public)
router.get('/', getAllProducts);

// Get product by ID (public)
router.get('/:id', getProductById);

// Create product (admin only)
router.post(
  '/',
  authenticate,
  authorize('admin'),
  [
    body('name').notEmpty().withMessage('Product name is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('category').notEmpty().withMessage('Category is required'),
    body('stock').isNumeric().withMessage('Stock must be a number'),
    validate,
  ],
  createProduct
);

// Update product (admin only)
router.put(
  '/:id',
  authenticate,
  authorize('admin'),
  [
    body('name').optional().notEmpty().withMessage('Product name cannot be empty'),
    body('description').optional().notEmpty().withMessage('Description cannot be empty'),
    body('price').optional().isNumeric().withMessage('Price must be a number'),
    body('category').optional().notEmpty().withMessage('Category cannot be empty'),
    body('stock').optional().isNumeric().withMessage('Stock must be a number'),
    validate,
  ],
  updateProduct
);

// Delete product (admin only)
router.delete('/:id', authenticate, authorize('admin'), deleteProduct);

export default router;
