import { Request, Response } from 'express';
import prisma from '../prismaClient';
import { AuthRequest } from '../middleware/auth';

export async function createEmployerProfile(req: AuthRequest, res: Response) {
  const userId = req.userId!;
  const profile = await prisma.employerProfile.create({ data: { userId } });
  return res.status(201).json(profile);
}

export async function createEmployeeProfile(req: AuthRequest, res: Response) {
  const userId = req.userId!;
  const profile = await prisma.employeeProfile.create({ data: { userId } });
  return res.status(201).json(profile);
}

export async function getMyProfile(req: AuthRequest, res: Response) {
  const userId = req.userId!;
  const user = await prisma.user.findUnique({ where: { id: userId }, include: { employerProfile: true, employeeProfile: true } });
  return res.json(user);
}
