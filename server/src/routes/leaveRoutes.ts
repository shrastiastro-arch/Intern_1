import express from 'express';
import {
    getAllLeaveRequests,
    getMyLeaveRequests,
    createLeaveRequest,
    updateLeaveRequestStatus,
    getAllLeaveBalances,
    getMyLeaveBalances,
} from '../controllers/leaveController';
import { protect, adminOrHROrManager } from '../middleware/authMiddleware';

const router = express.Router();

// Leave requests
router.route('/')
    .get(protect, adminOrHROrManager, getAllLeaveRequests)
    .post(protect, createLeaveRequest);

router.get('/my', protect, getMyLeaveRequests);
router.put('/:id/action', protect, adminOrHROrManager, updateLeaveRequestStatus);

// Leave balances
router.get('/balances', protect, adminOrHROrManager, getAllLeaveBalances);
router.get('/balances/my', protect, getMyLeaveBalances);

module.exports = router;