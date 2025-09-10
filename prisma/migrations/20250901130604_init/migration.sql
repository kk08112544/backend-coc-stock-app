/*
  Warnings:

  - You are about to drop the column `amount_borow` on the `Cart` table. All the data in the column will be lost.
  - Added the required column `amount_borrow` to the `Cart` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Cart" DROP COLUMN "amount_borow",
ADD COLUMN     "amount_borrow" INTEGER NOT NULL;
