-- CreateEnum
CREATE TYPE "OpportunityCategory" AS ENUM ('LOMBA', 'BEASISWA');

-- CreateEnum
CREATE TYPE "PublicationStatus" AS ENUM ('DRAFT', 'TERBIT', 'ARSIP');

-- CreateEnum
CREATE TYPE "ParticipationStatus" AS ENUM ('MENDAFTAR', 'LOLOS_SELEKSI', 'JUARA', 'TIDAK_LOLOS');

-- CreateTable
CREATE TABLE "Opportunity" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" "OpportunityCategory" NOT NULL,
    "organizer" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "deadline" TIMESTAMP(3) NOT NULL,
    "registrationUrl" TEXT,
    "posterUrl" TEXT,
    "status" "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
    "periodeId" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Opportunity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OpportunityParticipation" (
    "id" TEXT NOT NULL,
    "opportunityId" TEXT NOT NULL,
    "membershipId" TEXT NOT NULL,
    "status" "ParticipationStatus" NOT NULL DEFAULT 'MENDAFTAR',
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OpportunityParticipation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Opportunity_slug_key" ON "Opportunity"("slug");

-- CreateIndex
CREATE INDEX "Opportunity_status_deadline_idx" ON "Opportunity"("status", "deadline");

-- CreateIndex
CREATE INDEX "Opportunity_category_status_idx" ON "Opportunity"("category", "status");

-- CreateIndex
CREATE INDEX "Opportunity_periodeId_idx" ON "Opportunity"("periodeId");

-- CreateIndex
CREATE INDEX "OpportunityParticipation_membershipId_status_idx" ON "OpportunityParticipation"("membershipId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "OpportunityParticipation_opportunityId_membershipId_key" ON "OpportunityParticipation"("opportunityId", "membershipId");

-- AddForeignKey
ALTER TABLE "Opportunity" ADD CONSTRAINT "Opportunity_periodeId_fkey" FOREIGN KEY ("periodeId") REFERENCES "Periode"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Opportunity" ADD CONSTRAINT "Opportunity_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OpportunityParticipation" ADD CONSTRAINT "OpportunityParticipation_opportunityId_fkey" FOREIGN KEY ("opportunityId") REFERENCES "Opportunity"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OpportunityParticipation" ADD CONSTRAINT "OpportunityParticipation_membershipId_fkey" FOREIGN KEY ("membershipId") REFERENCES "Membership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
