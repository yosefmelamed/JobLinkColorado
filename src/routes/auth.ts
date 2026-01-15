import { Router } from 'express';
import { signup, login, confirmEmail } from '../controllers/authController';

const router = Router();
router.post('/signup', signup);
router.post('/login', login);
router.get('/confirm', confirmEmail);

export default router;
