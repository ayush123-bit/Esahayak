/*
  Warnings:

  - You are about to drop the column `budget` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `company` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Buyer` table. All the data in the column will be lost.
  - You are about to alter the column `phone` on the `Buyer` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(15)`.
  - The `status` column on the `Buyer` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `notes` on the `Buyer` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(1000)`.
  - You are about to drop the column `changes` on the `BuyerHistory` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `BuyerHistory` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `Buyer` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `city` to the `Buyer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fullName` to the `Buyer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `propertyType` to the `Buyer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `purpose` to the `Buyer` table without a default value. This is not possible if the table is not empty.
  - Made the column `phone` on table `Buyer` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `diff` to the `BuyerHistory` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."City" AS ENUM ('Chandigarh', 'Mohali', 'Zirakpur', 'Panchkula', 'Other');

-- CreateEnum
CREATE TYPE "public"."PropertyType" AS ENUM ('Apartment', 'Villa', 'Plot', 'Office', 'Retail');

-- CreateEnum
CREATE TYPE "public"."Purpose" AS ENUM ('Buy', 'Rent');

-- CreateEnum
CREATE TYPE "public"."Timeline" AS ENUM ('M0_3', 'M3_6', 'M6', 'Exploring');

-- CreateEnum
CREATE TYPE "public"."Source" AS ENUM ('Website', 'Referral', 'Walk_in', 'Call', 'Other');

-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('New', 'Qualified', 'Contacted', 'Visited', 'Negotiation', 'Converted', 'Dropped');

-- DropForeignKey
ALTER TABLE "public"."BuyerHistory" DROP CONSTRAINT "BuyerHistory_buyerId_fkey";

-- DropIndex
DROP INDEX "public"."Buyer_createdAt_idx";

-- DropIndex
DROP INDEX "public"."Buyer_ownerId_idx";

-- AlterTable
ALTER TABLE "public"."Buyer" DROP COLUMN "budget",
DROP COLUMN "company",
DROP COLUMN "name",
ADD COLUMN     "bhk" INTEGER,
ADD COLUMN     "budgetMax" INTEGER,
ADD COLUMN     "budgetMin" INTEGER,
ADD COLUMN     "city" "public"."City" NOT NULL,
ADD COLUMN     "fullName" VARCHAR(80) NOT NULL,
ADD COLUMN     "propertyType" "public"."PropertyType" NOT NULL,
ADD COLUMN     "purpose" "public"."Purpose" NOT NULL,
ADD COLUMN     "source" "public"."Source",
ADD COLUMN     "timeline" "public"."Timeline",
ALTER COLUMN "phone" SET NOT NULL,
ALTER COLUMN "phone" SET DATA TYPE VARCHAR(15),
DROP COLUMN "status",
ADD COLUMN     "status" "public"."Status" NOT NULL DEFAULT 'New',
ALTER COLUMN "tags" DROP DEFAULT,
ALTER COLUMN "notes" SET DATA TYPE VARCHAR(1000);

-- AlterTable
ALTER TABLE "public"."BuyerHistory" DROP COLUMN "changes",
DROP COLUMN "createdAt",
ADD COLUMN     "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "diff" JSONB NOT NULL;

-- DropEnum
DROP TYPE "public"."BuyerStatus";

-- CreateIndex
CREATE UNIQUE INDEX "Buyer_email_key" ON "public"."Buyer"("email");

-- AddForeignKey
ALTER TABLE "public"."BuyerHistory" ADD CONSTRAINT "BuyerHistory_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "public"."Buyer"("id") ON DELETE CASCADE ON UPDATE CASCADE;
