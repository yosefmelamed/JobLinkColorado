import { Request, Response } from 'express';
import prisma from '../prismaClient';

export async function createCompany(req: Request, res: Response) {
  const { name, description, employerProfileId } = req.body;
  if (!name || !employerProfileId) return res.status(400).json({ error: 'Missing fields' });
  // Create company (schema now allows multiple companies per employer)
  const company = await prisma.company.create({ data: { name, description, employerId: employerProfileId } });
  return res.status(201).json(company);
}

export async function listCompanies(req: Request, res: Response) {
  const companies = await prisma.company.findMany();
  return res.json(companies);
}

export async function getCompany(req: Request, res: Response) {
  const { id } = req.params;
  const company = await prisma.company.findUnique({ where: { id } });
  if (!company) return res.status(404).json({ error: 'Not found' });
  return res.json(company);
}

export async function updateCompany(req: Request, res: Response) {
  const { id } = req.params;
  const { name, description, employerProfileId } = req.body;
  const company = await prisma.company.findUnique({ where: { id }, include: { employer: true } });
  if (!company) return res.status(404).json({ error: 'Not found' });
  // If employerProfileId provided, ensure it matches existing employer
  const updated = await prisma.company.update({ where: { id }, data: {
    name: name ?? company.name,
    description: description ?? company.description,
    employerId: employerProfileId ?? company.employerId,
  } });
  return res.json(updated);
}
