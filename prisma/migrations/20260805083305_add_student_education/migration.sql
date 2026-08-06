/*
  Warnings:

  - You are about to drop the column `board` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `college` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `passoutYear` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `percentage` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `previousExperience` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `qualification` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `school` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `specialization` on the `StudentEducation` table. All the data in the column will be lost.
  - You are about to drop the column `university` on the `StudentEducation` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "StudentEducation" DROP COLUMN "board",
DROP COLUMN "college",
DROP COLUMN "passoutYear",
DROP COLUMN "percentage",
DROP COLUMN "previousExperience",
DROP COLUMN "qualification",
DROP COLUMN "school",
DROP COLUMN "specialization",
DROP COLUMN "university",
ADD COLUMN     "degreeCollege" TEXT,
ADD COLUMN     "degreeCourse" TEXT,
ADD COLUMN     "degreePercentage" DECIMAL(65,30),
ADD COLUMN     "degreeUniversity" TEXT,
ADD COLUMN     "degreeYear" TEXT,
ADD COLUMN     "diplomaBranch" TEXT,
ADD COLUMN     "diplomaCollege" TEXT,
ADD COLUMN     "diplomaPercentage" DECIMAL(65,30),
ADD COLUMN     "diplomaYear" TEXT,
ADD COLUMN     "highestQualification" TEXT,
ADD COLUMN     "postGraduationCollege" TEXT,
ADD COLUMN     "postGraduationCourse" TEXT,
ADD COLUMN     "postGraduationPercentage" DECIMAL(65,30),
ADD COLUMN     "postGraduationUniversity" TEXT,
ADD COLUMN     "postGraduationYear" TEXT,
ADD COLUMN     "tenthBoard" TEXT,
ADD COLUMN     "tenthPercentage" DECIMAL(65,30),
ADD COLUMN     "tenthSchool" TEXT,
ADD COLUMN     "tenthYear" TEXT,
ADD COLUMN     "twelfthBoard" TEXT,
ADD COLUMN     "twelfthPercentage" DECIMAL(65,30),
ADD COLUMN     "twelfthSchool" TEXT,
ADD COLUMN     "twelfthYear" TEXT;
