/*
  Warnings:

  - You are about to drop the `_ProfileToSkill` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `profileId` to the `Skill` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_ProfileToSkill" DROP CONSTRAINT "_ProfileToSkill_A_fkey";

-- DropForeignKey
ALTER TABLE "_ProfileToSkill" DROP CONSTRAINT "_ProfileToSkill_B_fkey";

-- AlterTable
ALTER TABLE "Skill" ADD COLUMN     "profileId" TEXT NOT NULL;

-- DropTable
DROP TABLE "_ProfileToSkill";

-- AddForeignKey
ALTER TABLE "Skill" ADD CONSTRAINT "Skill_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
