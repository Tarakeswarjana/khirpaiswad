import express from 'express';
import { body } from 'express-validator';
import {
  createOrder,
  getOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  getInvoice,
} from '../controllers/orderController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validator';

const router = express.Router();

// All order routes require authentication
router.use(authenticate);

// Create order (checkout)
router.post(
  '/',
  [
    body('shippingAddress.address').notEmpty().withMessage('Address is required'),
    body('shippingAddress.city').notEmpty().withMessage('City is required'),
    body('shippingAddress.postalCode').notEmpty().withMessage('Postal code is required'),
    body('shippingAddress.country').notEmpty().withMessage('Country is required'),
    body('paymentMethod').notEmpty().withMessage('Payment method is required'),
    validate,
  ],
  createOrder
);

// Get user's orders
router.get('/', getOrders);

// Get order by ID
router.get('/:id', getOrderById);

// Get invoice
router.get('/:id/invoice', getInvoice);

// Admin routes
// Get all orders (admin only)
router.get('/admin/all', authorize('admin'), getAllOrders);

// Update order status (admin only)
router.put(
  '/:id/status',
  authorize('admin'),
  [
    body('status')
      .optional()
      .isIn(['pending', 'confirm', 'processing', 'shipped', 'delivered', 'cancelled'])
      .withMessage('Invalid order status'),
    body('paymentStatus')
      .optional()
      .isIn(['pending', 'processing', 'completed'])
      .withMessage('Invalid payment status'),
    validate,
  ],
  updateOrderStatus
);

export default router;
