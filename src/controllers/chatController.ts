import { Request, Response } from 'express';
import prisma from '../prismaClient';
import { AuthRequest } from '../middleware/auth';

export async function startConversation(req: AuthRequest, res: Response) {
  const { employerProfileId, employeeProfileId } = req.body;
  if (!employerProfileId || !employeeProfileId) return res.status(400).json({ error: 'Missing fields' });
  const conv = await prisma.conversation.create({ data: { employerId: employerProfileId, employeeId: employeeProfileId } });
  return res.status(201).json(conv);
}

export async function sendMessage(req: AuthRequest, res: Response) {
  const { conversationId } = req.params;
  const { content } = req.body;
  const senderId = req.userId!;
  if (!content) return res.status(400).json({ error: 'Missing content' });
  const msg = await prisma.message.create({ data: { conversationId, senderId, content } });
  return res.status(201).json(msg);
}

export async function getMessages(req: AuthRequest, res: Response) {
  const { conversationId } = req.params;
  const msgs = await prisma.message.findMany({ where: { conversationId }, orderBy: { createdAt: 'asc' } });
  return res.json(msgs);
}
