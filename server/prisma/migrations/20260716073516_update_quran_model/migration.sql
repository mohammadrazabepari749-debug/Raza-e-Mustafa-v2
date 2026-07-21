/*
  Warnings:

  - You are about to drop the column `ayahsRead` on the `Quran` table. All the data in the column will be lost.
  - You are about to drop the column `goalCompleted` on the `Quran` table. All the data in the column will be lost.
  - You are about to drop the column `minutesRead` on the `Quran` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Quran" DROP COLUMN "ayahsRead",
DROP COLUMN "goalCompleted",
DROP COLUMN "minutesRead",
ADD COLUMN     "completed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "juz" INTEGER NOT NULL DEFAULT 1;
