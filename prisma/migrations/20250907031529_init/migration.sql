/*
  Warnings:

  - You are about to drop the column `img_url` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "img_url",
ADD COLUMN     "profile" TEXT;
