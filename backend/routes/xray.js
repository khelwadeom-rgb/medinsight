import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/auth.js';
import { uploadAndAnalyzeXray } from '../controllers/xrayController.js';

const router = express.Router();

// Multer memory storage configuration
const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB Limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only JPG, JPEG, and PNG are allowed.'));
        }
    }
});

// Upload & Analyze X-Ray
router.post(
    '/analyze',
    protect,
    upload.single('image'),   // ← FIXED HERE
    uploadAndAnalyzeXray
);

export default router;