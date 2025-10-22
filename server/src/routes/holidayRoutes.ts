import express from 'express';
import { getHolidays } from '../controllers/holidayController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// FIX: Corrected route definition. The underlying `protect` and `getHolidays` handlers now have correct signatures, resolving the overload error.
router.get('/', protect, getHolidays);

module.exports = router;
