import express from 'express';
import {
    getNotifications,
    markNotificationAsRead,
} from '../controllers/notificationController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', protect, getNotifications);
router.put('/:id/read', protect, markNotificationAsRead);

module.exports = router;