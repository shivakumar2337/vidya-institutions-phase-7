/*
  Warnings:

  - You are about to drop the column `disability` on the `StudentMedical` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContactName` on the `StudentMedical` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyNotes` on the `StudentMedical` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyRelation` on the `StudentMedical` table. All the data in the column will be lost.
  - You are about to drop the column `hospitalName` on the `StudentMedical` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "StudentMedical" DROP COLUMN "disability",
DROP COLUMN "emergencyContactName",
DROP COLUMN "emergencyNotes",
DROP COLUMN "emergencyRelation",
DROP COLUMN "hospitalName",
ADD COLUMN     "disabilities" TEXT,
ADD COLUMN     "emergencyContact" TEXT,
ADD COLUMN     "height" DECIMAL(65,30),
ADD COLUMN     "lastMedicalCheckup" TIMESTAMP(3),
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "organDonor" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "weight" DECIMAL(65,30);
