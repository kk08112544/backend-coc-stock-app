/*
  Warnings:

  - You are about to drop the `Borrow` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Borrow" DROP CONSTRAINT "Borrow_equip_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Borrow" DROP CONSTRAINT "Borrow_status_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Borrow" DROP CONSTRAINT "Borrow_user_id_fkey";

-- DropTable
DROP TABLE "public"."Borrow";

-- CreateTable
CREATE TABLE "public"."Disbursement" (
    "id" SERIAL NOT NULL,
    "cart_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "equip_id" INTEGER NOT NULL,
    "amount_borrow" INTEGER NOT NULL,
    "status_id" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Disbursement_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Disbursement" ADD CONSTRAINT "Disbursement_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Disbursement" ADD CONSTRAINT "Disbursement_equip_id_fkey" FOREIGN KEY ("equip_id") REFERENCES "public"."Equipment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Disbursement" ADD CONSTRAINT "Disbursement_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "public"."Status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
