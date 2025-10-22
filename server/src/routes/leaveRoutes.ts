import express from 'express';
import {
    getAllLeaveRequests,
    getMyLeaveRequests,
    getAllLeaveBalances,
    getMyLeaveBalances,
    submitLeaveRequest,
    actionLeaveRequest,
} from '../controllers/leaveController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(protect, getAllLeaveRequests)
    .post(protect, submitLeaveRequest);

router.get('/my', protect, getMyLeaveRequests);
router.get('/balances', protect, getAllLeaveBalances);
router.get('/balances/my', protect, getMyLeaveBalances);

router.put('/:id/action', protect, actionLeaveRequest);

export default router;
