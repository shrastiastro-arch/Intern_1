import express from 'express';
import {
    getDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment,
} from '../controllers/departmentController';
import { protect, adminOrHR } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .get(protect, getDepartments)
    .post(protect, adminOrHR, createDepartment);

router.route('/:id')
    .put(protect, adminOrHR, updateDepartment)
    .delete(protect, adminOrHR, deleteDepartment);

module.exports = router;