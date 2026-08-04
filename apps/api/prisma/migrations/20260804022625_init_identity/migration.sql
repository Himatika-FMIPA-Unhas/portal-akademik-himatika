-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Prodi" AS ENUM ('MATEMATIKA', 'SISTEM_INFORMASI', 'AKTUARIA');

-- CreateEnum
CREATE TYPE "MembershipStatus" AS ENUM ('AKTIF', 'CUTI', 'LULUS', 'NONAKTIF');

-- CreateEnum
CREATE TYPE "SystemRole" AS ENUM ('SUPERADMIN', 'USER');

-- CreateEnum
CREATE TYPE "Bidang" AS ENUM ('PENGURUS_INTI', 'PENGADERAN', 'MINAT_DAN_BAKAT', 'KEROHANIAN_ISLAM', 'AKADEMIK_DAN_KEMAHASISWAAN', 'EKSTERNAL', 'KESEKRETARIATAN');

-- CreateEnum
CREATE TYPE "Divisi" AS ENUM ('TANPA_DIVISI', 'AKADEMIK_ADIK', 'AKADEMIK_KAKAK', 'LOMBA', 'BEASISWA', 'UKT', 'WISUDA', 'PENGHUBUNG', 'KONTEN', 'PORTAL');

-- CreateEnum
CREATE TYPE "Jabatan" AS ENUM ('KETUA_UMUM', 'SEKRETARIS_UMUM', 'BENDAHARA_UMUM', 'KOORDINATOR', 'SEKRETARIS_BIDANG', 'ANGGOTA');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "systemRole" "SystemRole" NOT NULL DEFAULT 'USER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Membership" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "nim" TEXT NOT NULL,
    "prodi" "Prodi" NOT NULL,
    "angkatan" INTEGER NOT NULL,
    "status" "MembershipStatus" NOT NULL DEFAULT 'AKTIF',

    CONSTRAINT "Membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Periode" (
    "id" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3),

    CONSTRAINT "Periode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoleAssignment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "periodeId" TEXT NOT NULL,
    "bidang" "Bidang" NOT NULL,
    "divisi" "Divisi" NOT NULL DEFAULT 'TANPA_DIVISI',
    "jabatan" "Jabatan" NOT NULL,

    CONSTRAINT "RoleAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsentRecord" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "policyVersion" TEXT NOT NULL,
    "consentedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revokedAt" TIMESTAMP(3),

    CONSTRAINT "ConsentRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Membership_userId_key" ON "Membership"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Membership_nim_key" ON "Membership"("nim");

-- CreateIndex
CREATE INDEX "Membership_prodi_angkatan_idx" ON "Membership"("prodi", "angkatan");

-- CreateIndex
CREATE UNIQUE INDEX "Periode_year_key" ON "Periode"("year");

-- CreateIndex
CREATE INDEX "RoleAssignment_periodeId_bidang_divisi_idx" ON "RoleAssignment"("periodeId", "bidang", "divisi");

-- CreateIndex
CREATE UNIQUE INDEX "RoleAssignment_userId_periodeId_bidang_divisi_jabatan_key" ON "RoleAssignment"("userId", "periodeId", "bidang", "divisi", "jabatan");

-- CreateIndex
CREATE INDEX "ConsentRecord_userId_idx" ON "ConsentRecord"("userId");

-- AddForeignKey
ALTER TABLE "Membership" ADD CONSTRAINT "Membership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoleAssignment" ADD CONSTRAINT "RoleAssignment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoleAssignment" ADD CONSTRAINT "RoleAssignment_periodeId_fkey" FOREIGN KEY ("periodeId") REFERENCES "Periode"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsentRecord" ADD CONSTRAINT "ConsentRecord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Hanya boleh ada satu periode berjalan. Prisma tidak mendukung indeks parsial
-- di schema.prisma, jadi ditulis manual di sini.
CREATE UNIQUE INDEX "Periode_berjalan_unik" ON "Periode" ((1)) WHERE "endsAt" IS NULL;
