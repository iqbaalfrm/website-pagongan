-- Supabase Migration: 20260706000003_seed_dummy.sql
-- Menambahkan data dummy untuk pengajuan_surat dan pengaduan

-- 1. Data Dummy untuk pengajuan_surat
insert into public.pengajuan_surat (
    kode_tiket, jenis_surat, nama, nik, no_kk, alamat, no_hp, email, keperluan, status, catatan_admin, qr_code_data, tanggal_pengajuan, tanggal_diproses
) values 
(
    'TKT-260706-0001', 
    'Surat Keterangan Domisili', 
    'Siti Aminah', 
    '3321104403980002', 
    '3321101234560001', 
    'RT 02 / RW 01, Desa Pagongan, Kec. Talang, Kab. Tegal', 
    '081234567891', 
    'siti.aminah@gmail.com', 
    'Syarat pendaftaran beasiswa perkuliahan', 
    'Diajukan', 
    null, 
    null,
    timezone('utc'::text, now() - interval '2 hours'),
    null
),
(
    'TKT-260706-0002', 
    'Surat Keterangan Usaha (SKU)', 
    'Budi Santoso', 
    '3321101205940003', 
    '3321101234560002', 
    'RT 04 / RW 02, Desa Pagongan, Kec. Talang, Kab. Tegal', 
    '085712345678', 
    'budi.santoso@yahoo.com', 
    'Pengajuan Kredit Usaha Rakyat (KUR) Bank BRI', 
    'Diproses', 
    null, 
    null,
    timezone('utc'::text, now() - interval '1 day'),
    timezone('utc'::text, now() - interval '10 hours')
),
(
    'TKT-260706-0003', 
    'Surat Keterangan Tidak Mampu (SKTM)', 
    'Ahmad Hidayat', 
    '3321102108920001', 
    '3321101234560003', 
    'RT 01 / RW 03, Desa Pagongan, Kec. Talang, Kab. Tegal', 
    '089987654321', 
    'ahmad.hidayat@outlook.com', 
    'Keringanan biaya pengobatan Rumah Sakit', 
    'Disetujui', 
    'Surat berhasil disetujui dan diterbitkan secara digital.', 
    'VERIFIED-TKT-260706-0003-AHMAD-HIDAYAT',
    timezone('utc'::text, now() - interval '3 days'),
    timezone('utc'::text, now() - interval '2 days')
),
(
    'TKT-260706-0004', 
    'Surat Pengantar KTP / KK', 
    'Lani Lestari', 
    '3321106512990005', 
    '3321101234560004', 
    'RT 03 / RW 04, Desa Pagongan, Kec. Talang, Kab. Tegal', 
    '081399887766', 
    'lani.lestari@gmail.com', 
    'Pecah kartu keluarga setelah pernikahan', 
    'Ditolak', 
    'Dokumen KK asli tidak terlampir atau buram. Harap lakukan pengajuan ulang dengan berkas yang jelas.', 
    null,
    timezone('utc'::text, now() - interval '5 days'),
    timezone('utc'::text, now() - interval '4 days')
)
on conflict (kode_tiket) do nothing;

-- 2. Data Dummy untuk pengaduan
insert into public.pengaduan (
    kode_tiket, nama, no_hp, isi_pengaduan, status, catatan_admin, tanggal
) values 
(
    'ADU-260706-0001', 
    'Joko Widodo', 
    '081234567891', 
    'Lampu penerangan jalan umum di wilayah RT 03 RW 01 mati sejak 3 hari yang lalu. Mohon agar segera diperbaiki demi kenyamanan dan keamanan warga di malam hari.', 
    'Diajukan', 
    null, 
    timezone('utc'::text, now() - interval '1 hour')
),
(
    'ADU-260706-0002', 
    'Hendra Wijaya', 
    '081234567892', 
    'Terjadi penumpukan sampah liar di dekat pintu air irigasi RT 02 RW 02. Hal ini menyumbat aliran air ke sawah dan menimbulkan bau yang tidak sedap.', 
    'Diproses', 
    'Pengaduan telah dikoordinasikan dengan petugas kebersihan desa untuk dibersihkan sore ini.', 
    timezone('utc'::text, now() - interval '1 day')
),
(
    'ADU-260706-0003', 
    'Rina Kartika', 
    '081234567893', 
    'Jalan masuk di gang mawar RT 01 RW 03 berlubang cukup parah. Saat hujan tergenang air dan membahayakan pengendara motor.', 
    'Selesai', 
    'Jalan gang berlubang telah diuruk pasir batu secara gotong royong dan dijadwalkan untuk pengaspalan pada anggaran pembangunan termin berikutnya.', 
    timezone('utc'::text, now() - interval '5 days')
)
on conflict (kode_tiket) do nothing;
