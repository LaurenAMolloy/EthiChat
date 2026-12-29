-- CreateEnum
CREATE TYPE "Verdict" AS ENUM ('GO_AHEAD', 'USE_WITH_CAUTION', 'NOT_YET', 'INCOMPLETE');

-- CreateEnum
CREATE TYPE "RegisterStatus" AS ENUM ('APPROVED', 'APPROVED_WITH_CONDITIONS', 'NOT_YET');

-- CreateTable
CREATE TABLE "schools" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "schools_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reviews" (
    "id" TEXT NOT NULL,
    "toolName" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "reviewedByRole" TEXT NOT NULL,
    "questionSetVersion" INTEGER NOT NULL,
    "answers" JSONB NOT NULL,
    "verdict" "Verdict" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "schoolId" TEXT NOT NULL,

    CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "register_entries" (
    "id" TEXT NOT NULL,
    "toolName" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "publicSummary" TEXT NOT NULL,
    "ownerRole" TEXT NOT NULL,
    "yearGroups" TEXT NOT NULL,
    "status" "RegisterStatus" NOT NULL,
    "conditions" TEXT,
    "dateReviewed" DATE NOT NULL,
    "nextReviewDate" DATE NOT NULL,
    "vendorTermsNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "schoolId" TEXT NOT NULL,
    "reviewId" TEXT NOT NULL,

    CONSTRAINT "register_entries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "reviews_schoolId_createdAt_idx" ON "reviews"("schoolId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "register_entries_reviewId_key" ON "register_entries"("reviewId");

-- CreateIndex
CREATE INDEX "register_entries_schoolId_nextReviewDate_idx" ON "register_entries"("schoolId", "nextReviewDate");

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "register_entries" ADD CONSTRAINT "register_entries_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "register_entries" ADD CONSTRAINT "register_entries_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "reviews"("id") ON DELETE CASCADE ON UPDATE CASCADE;
