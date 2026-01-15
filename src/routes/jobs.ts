import { Router } from 'express';
import { createJob, listJobs, getJob, deleteJob } from '../controllers/jobController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
router.get('/', listJobs);
router.post('/', authMiddleware, createJob);
router.get('/:id', getJob);
router.delete('/:id', authMiddleware, deleteJob);

export default router;
