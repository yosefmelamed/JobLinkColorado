import { Router } from 'express';
import { createEmployerProfile, createEmployeeProfile, getMyProfile } from '../controllers/profileController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
router.post('/employer', authMiddleware, createEmployerProfile);
router.post('/employee', authMiddleware, createEmployeeProfile);
router.get('/me', authMiddleware, getMyProfile);

export default router;
