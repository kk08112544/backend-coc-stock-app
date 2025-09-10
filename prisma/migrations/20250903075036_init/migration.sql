-- AlterTable
ALTER TABLE "public"."Disbursement" ADD COLUMN     "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP;
