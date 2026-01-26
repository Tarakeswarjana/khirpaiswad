import express from 'express';
import { uploadImage } from '../controllers/uploadController';
import { authenticate, authorize } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = express.Router();

// Upload image (Admin only)
router.post(
  '/image',
  authenticate,
  authorize('admin'),
  upload.single('image'),
  uploadImage
);

export default router;
