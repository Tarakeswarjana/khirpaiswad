import express from 'express';
import { body } from 'express-validator';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from '../controllers/cartController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validator';

const router = express.Router();

// All cart routes require authentication
router.use(authenticate);

// Get cart
router.get('/', getCart);

// Add to cart
router.post(
  '/add',
  [
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1'),
    validate,
  ],
  addToCart
);

// Update cart item
router.put(
  '/update',
  [
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1'),
    validate,
  ],
  updateCartItem
);

// Remove from cart
router.delete('/remove/:productId', removeFromCart);

// Clear cart
router.delete('/clear', clearCart);

export default router;
