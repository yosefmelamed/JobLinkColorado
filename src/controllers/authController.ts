import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import prisma from '../prismaClient';
import { sendEmail } from '../utils/email';

export async function signup(req: Request, res: Response) {
  const { email, password, role } = req.body;
  if (!email || !password || !role) return res.status(400).json({ error: 'Missing fields' });
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({ error: 'Email already in use' });
  const hashed = await bcrypt.hash(password, 10);
  const token = uuidv4();
  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
      role: role === 'EMPLOYER' ? 'EMPLOYER' : 'EMPLOYEE',
      confirmationToken: token,
    },
  });

  const confirmUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/confirm?token=${token}`;
  await sendEmail(email, 'Confirm your account', `Click to confirm: ${confirmUrl}`);

  return res.status(201).json({ id: user.id, email: user.email });
}

export async function confirmEmail(req: Request, res: Response) {
  const { token } = req.query;
  if (!token || typeof token !== 'string') return res.status(400).json({ error: 'Missing token' });
  const user = await prisma.user.findUnique({ where: { confirmationToken: token } });
  if (!user) return res.status(400).json({ error: 'Invalid token' });
  await prisma.user.update({ where: { id: user.id }, data: { isConfirmed: true, confirmationToken: null } });
  return res.json({ ok: true });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ error: 'Invalid credentials' });
  if (!user.isConfirmed) return res.status(403).json({ error: 'Email not confirmed' });
  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  return res.json({ token });
}
