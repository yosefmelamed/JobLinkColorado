import { Router } from 'express';
import { createJob, listJobs, getJob, deleteJob, updateJob } from '../controllers/jobController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
router.get('/', listJobs);
router.post('/', authMiddleware, createJob);
router.get('/:id', getJob);
router.put('/:id', authMiddleware, updateJob);
router.delete('/:id', authMiddleware, deleteJob);

export default router;
