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
  const { search, location, employmentType, remoteType } = req.query;

  const jobs = await prisma.job.findMany({
    where: {
      AND: [
        search
          ? {
              OR: [
                { title: { contains: String(search), mode: 'insensitive' } },
                { description: { contains: String(search), mode: 'insensitive' } },
                { location: { contains: String(search), mode: 'insensitive' } },
                { company: { name: { contains: String(search), mode: 'insensitive' } } }, // added company search
              ],
            }
          : {},

        location
          ? { location: { contains: String(location), mode: 'insensitive' } }
          : {},

        employmentType
          ? { employmentType: String(employmentType) }
          : {},

        remoteType
          ? { remoteType: String(remoteType) }
          : {},
      ],
    },
    include: { company: true },
    orderBy: { createdAt: 'desc' },
  });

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

export async function updateJob(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const {
    title,
    description,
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
    companyId,
  } = req.body;

  const job = await prisma.job.findUnique({ where: { id }, include: { company: true } });
  if (!job) return res.status(404).json({ message: 'Job not found' });

  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  // ensure the authenticated user owns the employer account for this job's company
  const company = await prisma.company.findUnique({ where: { id: companyId || job.companyId }, include: { employer: true } });
  if (!company) return res.status(404).json({ message: 'Company not found' });
  if (!company.employer || company.employer.userId !== userId) return res.status(403).json({ message: 'You do not own this company' });

  const updated = await prisma.job.update({ where: { id }, data: {
    title: title ?? job.title,
    description: description ?? job.description,
    companyId: companyId ?? job.companyId,
    location: location ?? job.location,
    employmentType: employmentType ?? job.employmentType,
    remoteType: remoteType ?? job.remoteType,
    salaryMin: salaryMin !== undefined ? (salaryMin ? Number(salaryMin) : null) : job.salaryMin,
    salaryMax: salaryMax !== undefined ? (salaryMax ? Number(salaryMax) : null) : job.salaryMax,
    salaryCurrency: salaryCurrency ?? job.salaryCurrency,
    responsibilities: responsibilities ?? job.responsibilities,
    requirements: requirements ?? job.requirements,
    benefits: benefits ?? job.benefits,
    applicationUrl: applicationUrl ?? job.applicationUrl,
    closingDate: closingDate ? new Date(closingDate) : job.closingDate,
  } });

  return res.json(updated);
}
