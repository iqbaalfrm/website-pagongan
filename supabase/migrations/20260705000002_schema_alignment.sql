-- Supabase Migration: 20260705000002_schema_alignment.sql
-- Menyelaraskan skema database dengan spesifikasi Bagian 3 Master Prompt

-- 1. Tambah kolom jumlah_laki dan jumlah_perempuan ke tabel statistik_desa
alter table public.statistik_desa add column if not exists jumlah_laki integer not null default 2200;
alter table public.statistik_desa add column if not exists jumlah_perempuan integer not null default 2300;

-- Update baris data statistik yang sudah di-seed sebelumnya agar jumlah_laki + jumlah_perempuan = jumlah_penduduk
update public.statistik_desa
set jumlah_laki = 2200, jumlah_perempuan = 2300
where jumlah_penduduk = 4500;

-- 2. Tambah kolom qr_code_data ke tabel pengajuan_surat
alter table public.pengajuan_surat add column if not exists qr_code_data text;
