-- CreateEnum
CREATE TYPE "HospitalOwnership" AS ENUM ('PUBLIC', 'PRIVATE', 'NGO');

-- CreateTable
CREATE TABLE "hospitals" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ownership" "HospitalOwnership" NOT NULL DEFAULT 'PUBLIC',
    "location" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "province" TEXT,
    "responsibility" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "bedCapacity" INTEGER,
    "notes" TEXT,
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "hospitals_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "hospitals_district_idx" ON "hospitals"("district");

-- AddForeignKey
ALTER TABLE "hospitals" ADD CONSTRAINT "hospitals_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
