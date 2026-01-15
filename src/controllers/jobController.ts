import { Request, Response } from 'express';
import prisma from '../prismaClient';

export async function createJob(req: Request, res: Response) {
  const { title, description, companyId } = req.body;
  if (!title || !description || !companyId) return res.status(400).json({ error: 'Missing fields' });
  const job = await prisma.job.create({ data: { title, description, companyId } });
  return res.status(201).json(job);
}

export async function listJobs(req: Request, res: Response) {
  const jobs = await prisma.job.findMany({ include: { company: true } });
  return res.json(jobs);
}

export async function getJob(req: Request, res: Response) {
  const { id } = req.params;
  const job = await prisma.job.findUnique({ where: { id }, include: { company: true } });
  if (!job) return res.status(404).json({ error: 'Not found' });
  return res.json(job);
}

export async function deleteJob(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.job.delete({ where: { id } });
  return res.json({ ok: true });
}
