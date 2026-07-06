-- Supabase Migration: 20260705000001_apb_ppid_complaints.sql
-- Menambahkan tabel apbdes, dokumen_ppid, dan pengaduan ke skema Desa Pagongan

-- 1. Tabel apbdes
create table if not exists public.apbdes (
    id uuid default gen_random_uuid() primary key,
    tahun integer not null,
    pendapatan bigint not null default 0,
    belanja bigint not null default 0,
    pembiayaan bigint not null default 0,
    dokumen_url text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed data awal untuk apbdes
insert into public.apbdes (tahun, pendapatan, belanja, pembiayaan)
values 
(2025, 1250000000, 1200000000, 50000000),
(2026, 1400000000, 1380000000, 20000000)
on conflict do nothing;

-- 2. Tabel dokumen_ppid
create table if not exists public.dokumen_ppid (
    id uuid default gen_random_uuid() primary key,
    judul text not null,
    file_url text not null,
    kategori text not null,
    tanggal_upload timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed data awal dokumen ppid
insert into public.dokumen_ppid (judul, file_url, kategori)
values 
('Rencana Kerja Pemerintah Desa (RKPDes) 2026', 'https://placeholder.co/rkpdes-2026.pdf', 'Rencana Kerja'),
('Laporan Realisasi APBDesa Semester I 2026', 'https://placeholder.co/realisasi-apbdes-2026.pdf', 'Keuangan')
on conflict do nothing;

-- 3. Tabel pengaduan
create table if not exists public.pengaduan (
    id uuid default gen_random_uuid() primary key,
    kode_tiket text not null unique,
    nama text not null,
    no_hp varchar(20) not null,
    isi_pengaduan text not null,
    status text not null default 'Diajukan', -- Diajukan, Diproses, Selesai
    catatan_admin text,
    tanggal timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index untuk mempercepat lookup status pengaduan warga
create index if not exists idx_pengaduan_kode_tiket on public.pengaduan(kode_tiket);

--------------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) & POLICIES
--------------------------------------------------------------------------------

alter table public.apbdes enable row level security;
alter table public.dokumen_ppid enable row level security;
alter table public.pengaduan enable row level security;

-- Kebijakan apbdes
create policy "APBDes dapat dibaca publik" on public.apbdes
    for select using (true);
create policy "APBDes hanya dapat dikelola Admin" on public.apbdes
    for all to authenticated using (true);

-- Kebijakan dokumen_ppid
create policy "PPID dapat dibaca publik" on public.dokumen_ppid
    for select using (true);
create policy "PPID hanya dapat dikelola Admin" on public.dokumen_ppid
    for all to authenticated using (true);

-- Kebijakan pengaduan
create policy "Siapapun dapat mengirimkan pengaduan" on public.pengaduan
    for insert with check (true);
create policy "Hanya Admin terautentikasi yang dapat mengelola pengaduan" on public.pengaduan
    for all to authenticated using (true);

--------------------------------------------------------------------------------
-- POSTGRES RPC FUNCTIONS
--------------------------------------------------------------------------------

-- Fungsi get_pengaduan_by_kode_tiket:
-- Untuk pencarian status pengaduan publik tanpa mengekspos data no_hp demi privacy
create or replace function public.get_pengaduan_by_kode_tiket(kode text)
returns table (
    id uuid,
    kode_tiket text,
    nama text,
    isi_pengaduan text,
    status text,
    catatan_admin text,
    tanggal timestamp with time zone
) security definer as $$
begin
    return query
    select p.id, p.kode_tiket, p.nama, p.isi_pengaduan, p.status, p.catatan_admin, p.tanggal
    from public.pengaduan p
    where p.kode_tiket = kode;
end;
$$ language plpgsql;
