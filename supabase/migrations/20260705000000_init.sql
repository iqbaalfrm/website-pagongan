-- Supabase Migration: 20260705000000_init.sql
-- Inisialisasi skema database untuk Website Profil & Sistem Administrasi Surat Desa Pagongan

-- 1. Tabel statistik_desa
create table public.statistik_desa (
    id uuid default gen_random_uuid() primary key,
    jumlah_penduduk integer not null default 0,
    jumlah_kk integer not null default 0,
    jumlah_rt integer not null default 0,
    jumlah_rw integer not null default 0,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed data awal untuk statistik_desa
insert into public.statistik_desa (jumlah_penduduk, jumlah_kk, jumlah_rt, jumlah_rw)
values (4500, 1200, 18, 4);

-- 2. Tabel berita
create table public.berita (
    id uuid default gen_random_uuid() primary key,
    judul text not null,
    isi text not null,
    kategori text not null,
    gambar text,
    tanggal_publish timestamp with time zone default timezone('utc'::text, now()) not null,
    penulis text not null
);

-- Seed berita dummy
insert into public.berita (judul, isi, kategori, gambar, penulis)
values 
('Pembangunan Saluran Irigasi Baru di RW 02', 'Pemerintah Desa Pagongan mulai membangun saluran irigasi baru sepanjang 200 meter di wilayah RW 02 untuk memperlancar aliran air ke sawah warga. Proyek ini didanai oleh Dana Desa tahun anggaran 2026.', 'Kegiatan', null, 'Sekretaris Desa'),
('Pengumuman Layanan Posyandu Balita Bulan Juli', 'Layanan Posyandu Balita Desa Pagongan bulan Juli akan diselenggarakan di Balai Desa mulai tanggal 10 hingga 12 Juli 2026 pukul 08.00 WIB. Diharapkan seluruh ibu membawa balitanya.', 'Pengumuman', null, 'Bidan Desa');

-- 3. Tabel galeri
create table public.galeri (
    id uuid default gen_random_uuid() primary key,
    judul text not null,
    file_media text not null,
    tanggal_upload timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed galeri dummy
insert into public.galeri (judul, file_media)
values 
('Musyawarah Rencana Pembangunan Desa 2026', 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4'),
('Gotong Royong Bersih Dusun RT 05', 'https://images.unsplash.com/photo-1544027993-37dbfe43562a');

-- 4. Tabel jenis_surat
create table public.jenis_surat (
    id uuid default gen_random_uuid() primary key,
    nama_jenis text not null unique,
    template_file text,
    field_tambahan jsonb default '[]'::jsonb
);

-- Seed jenis_surat dummy
insert into public.jenis_surat (nama_jenis, template_file, field_tambahan)
values 
('Surat Keterangan Tidak Mampu (SKTM)', 'sktm_template.pdf', '[{"name": "pekerjaan_orang_tua", "label": "Pekerjaan Orang Tua/Wali", "type": "text", "required": true}]'::jsonb),
('Surat Keterangan Domisili', 'domisili_template.pdf', '[]'::jsonb),
('Surat Pengantar KTP / KK', 'pengantar_ktp_kk_template.pdf', '[]'::jsonb),
('Surat Keterangan Usaha (SKU)', 'sku_template.pdf', '[{"name": "nama_usaha", "label": "Nama Usaha", "type": "text", "required": true}, {"name": "jenis_usaha", "label": "Jenis Usaha/Bidang", "type": "text", "required": true}]'::jsonb);

-- 5. Tabel pengajuan_surat
create table public.pengajuan_surat (
    id uuid default gen_random_uuid() primary key,
    kode_tiket text not null unique,
    jenis_surat text not null,
    nama text not null,
    nik varchar(16) not null,
    no_kk varchar(16) not null,
    alamat text not null,
    no_hp varchar(20) not null,
    email text,
    keperluan text not null,
    dokumen_pendukung text[] default '{}'::text[],
    status text not null default 'Diajukan',
    catatan_admin text,
    file_surat_url text,
    tanggal_pengajuan timestamp with time zone default timezone('utc'::text, now()) not null,
    tanggal_diproses timestamp with time zone
);

-- Index untuk mempercepat lookup status menggunakan kode_tiket
create index idx_pengajuan_kode_tiket on public.pengajuan_surat(kode_tiket);

-- 6. Tabel notifikasi_log
create table public.notifikasi_log (
    id uuid default gen_random_uuid() primary key,
    pengajuan_id uuid references public.pengajuan_surat(id) on delete cascade,
    no_hp varchar(20) not null,
    pesan text not null,
    status_kirim text not null default 'Pending',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Tabel admin_profiles
create table public.admin_profiles (
    id uuid references auth.users on delete cascade primary key,
    nama text not null,
    role text not null default 'Staff', -- Super Admin, Staff
    no_hp varchar(20),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

--------------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) & POLICIES
--------------------------------------------------------------------------------

-- Aktifkan RLS untuk semua tabel
alter table public.statistik_desa enable row level security;
alter table public.berita enable row level security;
alter table public.galeri enable row level security;
alter table public.jenis_surat enable row level security;
alter table public.pengajuan_surat enable row level security;
alter table public.notifikasi_log enable row level security;
alter table public.admin_profiles enable row level security;

-- Kebijakan statistik_desa: Semua bisa baca, hanya Admin terautentikasi bisa ubah
create policy "Statistik Desa dapat dibaca publik" on public.statistik_desa
    for select using (true);
create policy "Statistik Desa hanya dapat dikelola Admin" on public.statistik_desa
    for all to authenticated using (true);

-- Kebijakan berita: Semua bisa baca, hanya Admin terautentikasi bisa ubah
create policy "Berita dapat dibaca publik" on public.berita
    for select using (true);
create policy "Berita hanya dapat dikelola Admin" on public.berita
    for all to authenticated using (true);

-- Kebijakan galeri: Semua bisa baca, hanya Admin terautentikasi bisa ubah
create policy "Galeri dapat dibaca publik" on public.galeri
    for select using (true);
create policy "Galeri hanya dapat dikelola Admin" on public.galeri
    for all to authenticated using (true);

-- Kebijakan jenis_surat: Semua bisa baca, hanya Admin terautentikasi bisa ubah
create policy "Jenis Surat dapat dibaca publik" on public.jenis_surat
    for select using (true);
create policy "Jenis Surat hanya dapat dikelola Admin" on public.jenis_surat
    for all to authenticated using (true);

-- Kebijakan pengajuan_surat:
-- 1. Publik (anon) dan Admin (authenticated) bisa memasukkan (INSERT) data pengajuan baru
create policy "Siapapun dapat melakukan pengajuan surat" on public.pengajuan_surat
    for insert with check (true);

-- 2. Hanya Admin (authenticated) yang bisa melihat dan memperbarui seluruh data pengajuan surat
create policy "Hanya Admin terautentikasi yang dapat mengakses data pengajuan" on public.pengajuan_surat
    for all to authenticated using (true);

-- Kebijakan notifikasi_log: Hanya Admin yang bisa mengelola
create policy "Hanya Admin yang dapat mengakses notifikasi log" on public.notifikasi_log
    for all to authenticated using (true);

-- Kebijakan admin_profiles:
-- 1. User terautentikasi bisa membaca data profilnya sendiri
create policy "User dapat melihat profil sendiri" on public.admin_profiles
    for select to authenticated using (auth.uid() = id);

-- 2. Admin terautentikasi dapat melihat daftar profil admin (untuk koordinasi)
create policy "Admin dapat melihat profil admin lain" on public.admin_profiles
    for select to authenticated using (true);

-- 3. Super Admin memiliki akses penuh untuk mengelola profil admin lainnya
create policy "Super Admin dapat mengelola profil admin" on public.admin_profiles
    for all to authenticated using (
        (select role from public.admin_profiles where id = auth.uid()) = 'Super Admin'
    );

--------------------------------------------------------------------------------
-- POSTGRES RPC FUNCTIONS
--------------------------------------------------------------------------------

-- Fungsi get_pengajuan_by_kode_tiket:
-- Digunakan oleh warga di halaman publik untuk mencari status pengajuan berdasarkan kode_tiket tanpa memaparkan data sensitif.
create or replace function public.get_pengajuan_by_kode_tiket(kode text)
returns table (
    id uuid,
    kode_tiket text,
    jenis_surat text,
    nama text,
    status text,
    catatan_admin text,
    file_surat_url text,
    tanggal_pengajuan timestamp with time zone,
    tanggal_diproses timestamp with time zone
) security definer as $$
begin
    return query
    select p.id, p.kode_tiket, p.jenis_surat, p.nama, p.status, p.catatan_admin, p.file_surat_url, p.tanggal_pengajuan, p.tanggal_diproses
    from public.pengajuan_surat p
    where p.kode_tiket = kode;
end;
$$ language plpgsql;

--------------------------------------------------------------------------------
-- TRIGGERS & FUNCTIONS
--------------------------------------------------------------------------------

-- Fungsi otomatis menyalin profil saat akun didaftarkan melalui Supabase Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
    insert into public.admin_profiles (id, nama, role, no_hp)
    values (
        new.id,
        coalesce(new.raw_user_meta_data->>'nama', 'Staf Pelayanan'),
        coalesce(new.raw_user_meta_data->>'role', 'Staff'),
        new.raw_user_meta_data->>'no_hp'
    );
    return new;
end;
$$ language plpgsql security definer;

-- Trigger pada auth.users
create or replace trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();
