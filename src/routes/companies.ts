import { Router } from 'express';
import { createCompany, listCompanies, getCompany } from '../controllers/companyController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
router.get('/', listCompanies);
router.post('/', authMiddleware, createCompany);
router.get('/:id', getCompany);

export default router;
