import { Router } from 'express';
import { startConversation, sendMessage, getMessages } from '../controllers/chatController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
router.post('/conversations', authMiddleware, startConversation);
router.post('/conversations/:conversationId/messages', authMiddleware, sendMessage);
router.get('/conversations/:conversationId/messages', authMiddleware, getMessages);

export default router;
