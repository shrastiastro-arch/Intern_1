import express from 'express';
import {
    getAllPayroll,
    getMyPayroll,
    generatePayroll,
    markPayrollAsPaid,
} from '../controllers/payrollController';
import { protect, adminOrHR } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .get(protect, adminOrHR, getAllPayroll);

router.get('/my', protect, getMyPayroll);
router.post('/generate', protect, adminOrHR, generatePayroll);
router.post('/:id/mark-paid', protect, adminOrHR, markPayrollAsPaid);

module.exports = router;