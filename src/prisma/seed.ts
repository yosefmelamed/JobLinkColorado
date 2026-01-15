import dotenv from 'dotenv';
dotenv.config();
import bcrypt from 'bcryptjs';
import prisma from '../prismaClient';

async function main() {
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.job.deleteMany();
  await prisma.company.deleteMany();
  await prisma.employeeProfile.deleteMany();
  await prisma.employerProfile.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash('password123', 10);

  const employerUser = await prisma.user.create({
    data: {
      email: 'employer@example.com',
      password,
      role: 'EMPLOYER',
      isConfirmed: true,
    },
  });

  const employeeUser = await prisma.user.create({
    data: {
      email: 'employee@example.com',
      password,
      role: 'EMPLOYEE',
      isConfirmed: true,
    },
  });

  const employerProfile = await prisma.employerProfile.create({ data: { userId: employerUser.id } });
  const employeeProfile = await prisma.employeeProfile.create({ data: { userId: employeeUser.id } });

  const company = await prisma.company.create({ data: { name: 'Acme Inc', description: 'We build stuff', employerId: employerProfile.id } });

  const job = await prisma.job.create({ data: { title: 'Backend Developer', description: 'Node.js, TypeScript', companyId: company.id } });

  const conv = await prisma.conversation.create({ data: { employerId: employerProfile.id, employeeId: employeeProfile.id } });

  await prisma.message.create({ data: { conversationId: conv.id, senderId: employerUser.id, content: 'Hello, interested in your profile.' } });

  console.log('Seed finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
