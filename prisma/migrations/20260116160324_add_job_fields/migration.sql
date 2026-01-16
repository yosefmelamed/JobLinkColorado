-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "applicationUrl" TEXT,
ADD COLUMN     "benefits" TEXT,
ADD COLUMN     "closingDate" TIMESTAMP(3),
ADD COLUMN     "employmentType" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "remoteType" TEXT,
ADD COLUMN     "requirements" TEXT,
ADD COLUMN     "responsibilities" TEXT,
ADD COLUMN     "salaryCurrency" TEXT,
ADD COLUMN     "salaryMax" INTEGER,
ADD COLUMN     "salaryMin" INTEGER;
