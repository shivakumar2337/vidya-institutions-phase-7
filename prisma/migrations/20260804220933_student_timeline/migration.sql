/*
  Warnings:

  - You are about to drop the column `address` on the `StudentContact` table. All the data in the column will be lost.
  - You are about to drop the column `familyNotes` on the `StudentFamily` table. All the data in the column will be lost.
  - You are about to drop the column `siblings` on the `StudentFamily` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContact` on the `StudentMedical` table. All the data in the column will be lost.
  - You are about to drop the column `firstName` on the `StudentPersonal` table. All the data in the column will be lost.
  - You are about to drop the column `lastName` on the `StudentPersonal` table. All the data in the column will be lost.
  - You are about to drop the column `middleName` on the `StudentPersonal` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "StudentDocumentType" AS ENUM ('PHOTO', 'AADHAAR', 'PAN', 'PASSPORT', 'TENTH_MEMO', 'INTER_MEMO', 'DEGREE', 'TC', 'RESUME', 'EXPERIENCE', 'OTHER');

-- AlterTable
ALTER TABLE "CompanySetting" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Enquiry" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "StudentContact" DROP COLUMN "address",
ADD COLUMN     "addressLine1" TEXT,
ADD COLUMN     "addressLine2" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3),
ADD COLUMN     "village" TEXT;

-- AlterTable
ALTER TABLE "StudentEducation" ADD COLUMN     "board" TEXT,
ADD COLUMN     "certifications" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "school" TEXT,
ADD COLUMN     "specialization" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "StudentFamily" DROP COLUMN "familyNotes",
DROP COLUMN "siblings",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "familyIncome" DECIMAL(65,30),
ADD COLUMN     "fatherCompany" TEXT,
ADD COLUMN     "fatherEmail" TEXT,
ADD COLUMN     "guardianEmail" TEXT,
ADD COLUMN     "motherCompany" TEXT,
ADD COLUMN     "motherEmail" TEXT,
ADD COLUMN     "siblingDetails" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "StudentMedical" DROP COLUMN "emergencyContact",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "disability" TEXT,
ADD COLUMN     "doctorPhone" TEXT,
ADD COLUMN     "emergencyContactName" TEXT,
ADD COLUMN     "emergencyRelation" TEXT,
ADD COLUMN     "insuranceNumber" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "StudentPersonal" DROP COLUMN "firstName",
DROP COLUMN "lastName",
DROP COLUMN "middleName",
ADD COLUMN     "caste" TEXT,
ADD COLUMN     "category" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "drivingLicense" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3),
ADD COLUMN     "voterId" TEXT;

-- CreateTable
CREATE TABLE "StudentNote" (
    "id" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "note" TEXT NOT NULL,
    "createdBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StudentNote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StudentTimeline" (
    "id" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StudentTimeline_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "StudentNote" ADD CONSTRAINT "StudentNote_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StudentTimeline" ADD CONSTRAINT "StudentTimeline_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE CASCADE ON UPDATE CASCADE;
