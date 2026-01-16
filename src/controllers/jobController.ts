import { Request, Response } from 'express';
import prisma from '../prismaClient';
import { AuthRequest } from '../middleware/auth';

export async function createJob(req: AuthRequest, res: Response) {
  const {
    title,
    description,
    companyId,
    location,
    employmentType,
    remoteType,
    salaryMin,
    salaryMax,
    salaryCurrency,
    responsibilities,
    requirements,
    benefits,
    applicationUrl,
    closingDate,
  } = req.body;

  if (!title || !description || !companyId) return res.status(400).json({ message: 'Missing fields' });

  // ensure company exists and belongs to the authenticated employer
  const company = await prisma.company.findUnique({ where: { id: companyId }, include: { employer: true } });
  if (!company) return res.status(404).json({ message: 'Company not found' });
  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  if (!company.employer || company.employer.userId !== userId) {
    return res.status(403).json({ message: 'You do not own this company' });
  }

  const job = await prisma.job.create({ data: {
    title,
    description,
    companyId,
    location: location || undefined,
    employmentType: employmentType || undefined,
    remoteType: remoteType || undefined,
    salaryMin: salaryMin ? Number(salaryMin) : undefined,
    salaryMax: salaryMax ? Number(salaryMax) : undefined,
    salaryCurrency: salaryCurrency || undefined,
    responsibilities: responsibilities || undefined,
    requirements: requirements || undefined,
    benefits: benefits || undefined,
    applicationUrl: applicationUrl || undefined,
    closingDate: closingDate ? new Date(closingDate) : undefined,
  } });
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
