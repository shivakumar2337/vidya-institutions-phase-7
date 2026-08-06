/*
  Warnings:

  - You are about to drop the column `createdAt` on the `StudentDocument` table. All the data in the column will be lost.
  - You are about to drop the column `mimeType` on the `StudentDocument` table. All the data in the column will be lost.
  - You are about to drop the column `verified` on the `StudentDocument` table. All the data in the column will be lost.
  - You are about to drop the column `verifiedBy` on the `StudentDocument` table. All the data in the column will be lost.
  - You are about to drop the column `verifiedDate` on the `StudentDocument` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "StudentDocument" DROP COLUMN "createdAt",
DROP COLUMN "mimeType",
DROP COLUMN "verified",
DROP COLUMN "verifiedBy",
DROP COLUMN "verifiedDate",
ADD COLUMN     "fileType" TEXT,
ADD COLUMN     "isVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "fileName" DROP NOT NULL,
ALTER COLUMN "fileUrl" DROP NOT NULL;
