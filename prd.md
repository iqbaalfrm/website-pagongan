# Product Requirements Document (PRD)
## Website Profil & Sistem Administrasi Surat Online — Desa Pagongan, Tegal

**Versi:** 1.0
**Status:** Draft untuk PKM
**Tanggal:** Juli 2026

---

## 1. Latar Belakang

Desa Pagongan, Kecamatan Talang, Kabupaten Tegal belum memiliki website profil resmi maupun sistem digital untuk pelayanan administrasi surat warga. Saat ini proses pengajuan surat (SKTM, surat domisili, surat pengantar, dll) masih dilakukan secara manual dengan warga datang langsung ke kantor desa, yang menyebabkan:

- Warga harus meluangkan waktu untuk datang ke kantor desa, kadang lebih dari sekali
- Perangkat desa kesulitan melacak dan mengarsipkan pengajuan surat
- Tidak ada media informasi resmi desa yang bisa diakses publik (potensi desa, berita, kontak)

Proyek ini bertujuan membangun **website profil desa** sekaligus **sistem pengajuan surat online tanpa login** yang mudah dipakai oleh semua kalangan warga, termasuk yang kurang familiar dengan teknologi.

---

## 2. Tujuan (Goals)

1. Menyediakan media informasi digital resmi tentang Desa Pagongan (profil, potensi, berita, kontak)
2. Mempermudah warga mengajukan surat administrasi tanpa perlu datang ke kantor desa untuk pengajuan awal
3. Mempermudah perangkat desa memproses, melacak, dan mengarsipkan pengajuan surat secara digital
4. Meningkatkan transparansi dan kecepatan pelayanan administrasi desa

## 3. Target Pengguna

| Peran | Deskripsi | Kebutuhan Akses |
|---|---|---|
| **Warga (Publik)** | Warga Desa Pagongan yang ingin mengajukan surat atau melihat info desa | Tanpa login |
| **Admin/Perangkat Desa** | Kepala desa, sekretaris desa, staf pelayanan | Login (role-based) |
| **Pengunjung Umum** | Masyarakat luar yang ingin tahu profil desa | Tanpa login |

## 4. Ruang Lingkup (Scope)

### In Scope
- Website profil desa (statis/CMS ringan)
- Form pengajuan surat publik tanpa login
- Sistem kode tiket untuk tracking pengajuan
- Dashboard admin (dengan login) untuk kelola pengajuan
- Generate surat otomatis dalam format PDF
- Notifikasi status via WhatsApp dan/atau Email
- Verifikasi keaslian surat via QR Code

### Out of Scope (fase awal)
- Pembayaran online (retribusi, dll)
- Integrasi langsung dengan Dukcapil/sistem kependudukan nasional
- Aplikasi mobile native (fokus web responsive dulu)

---

## 5. Fitur — Website Profil Desa

### 5.1 Beranda
- Sambutan Kepala Desa
- Statistik singkat: jumlah penduduk, jumlah RT/RW, jumlah KK
- Highlight berita/pengumuman terbaru

### 5.2 Profil Desa
- Sejarah desa
- Visi & Misi
- Struktur organisasi perangkat desa (dengan foto & jabatan)
- Peta wilayah desa

### 5.3 Potensi Desa
- UMKM & produk unggulan
- Sektor pertanian/perikanan (jika relevan)
- Wisata desa (jika ada)

### 5.4 Berita & Pengumuman
- Daftar berita dengan kategori (kegiatan, pengumuman, info penting)
- Halaman detail berita

### 5.5 Galeri
- Galeri foto/video kegiatan desa

### 5.6 Kontak
- Alamat kantor desa, jam layanan
- Nomor WhatsApp/telepon
- Peta lokasi (embed Google Maps)

---

## 6. Fitur — Sistem Administrasi Surat (Tanpa Login untuk Warga)

### 6.1 Alur Utama (User Flow)

```
[Warga buka halaman "Ajukan Surat"]
        ↓
[Pilih jenis surat] → SKTM / Domisili / Pengantar KTP-KK / Usaha / dll
        ↓
[Isi form data diri + keperluan]
        ↓
[Upload dokumen pendukung] → foto KTP, KK, dokumen lain (jika perlu)
        ↓
[Submit]
        ↓
[Sistem generate KODE TIKET unik] → contoh: PGN-2026-0042
        ↓
[Kode tiket ditampilkan di layar + dikirim via WhatsApp/Email]
        ↓
[Warga cek status kapan saja di halaman "Cek Status"] ← masukkan kode tiket
        ↓
   ┌────────────┬─────────────┬──────────────┐
 [Diproses]   [Ditolak]     [Disetujui]
                 ↓               ↓
          [Alasan ditampilkan] [Download surat PDF + QR Code]
```

### 6.2 Form Pengajuan Surat
Field umum yang perlu ada:
- Jenis surat (dropdown)
- Nama lengkap
- NIK
- Nomor KK
- Alamat (RT/RW)
- Nomor HP/WhatsApp aktif (wajib, untuk notifikasi)
- Email (opsional)
- Keperluan/alasan pengajuan
- Upload dokumen pendukung (foto KTP, KK — format jpg/png/pdf, max 2MB per file)

### 6.3 Kode Tiket
- Format: `PGN-[TAHUN]-[4 digit random/urut acak]`, contoh `PGN-2026-7X3K`
- **Wajib menggunakan kombinasi acak (bukan angka urut 1,2,3,...)** agar warga lain tidak bisa menebak dan melihat data pengajuan orang lain
- Kode tiket ini adalah satu-satunya "kunci" untuk mengakses status pengajuan — jadi harus ditampilkan jelas dan dikirim otomatis ke WhatsApp/Email warga

### 6.4 Halaman Cek Status
- Input: kode tiket
- Output: status pengajuan (Diajukan / Diproses / Disetujui / Ditolak), tanggal submit, catatan admin (jika ditolak)
- Jika disetujui: tombol download surat PDF

### 6.5 Notifikasi
- Saat status berubah (diproses/disetujui/ditolak) → kirim notifikasi otomatis ke WhatsApp warga (dan/atau email)
- Isi notifikasi minimal: kode tiket, status baru, link cek status

### 6.6 Generate Surat Otomatis
- Setelah admin approve, sistem otomatis mengisi template surat (format .docx/.pdf) dengan data dari form
- Surat hasil generate ditambahkan **QR Code** yang berisi link/kode verifikasi keaslian surat
- Warga bisa download surat dalam format PDF siap cetak

### 6.7 Verifikasi Keaslian Surat (QR Code)
- Setiap surat yang sudah disetujui memiliki QR Code unik
- Saat discan, mengarah ke halaman publik yang menampilkan info dasar (nomor surat, nama, jenis surat, tanggal terbit, status "ASLI/TERDAFTAR") tanpa membuka data sensitif lengkap

---

## 7. Fitur — Dashboard Admin (Dengan Login)

### 7.1 Autentikasi
- Login khusus untuk perangkat desa (username/password atau email)
- Role: Super Admin (Kepala/Sekretaris Desa) dan Staff Pelayanan
- Role Super Admin bisa kelola akun staff, role Staff hanya bisa proses pengajuan

### 7.2 Dashboard Utama
- Ringkasan jumlah pengajuan: baru, diproses, disetujui, ditolak
- Grafik statistik jenis surat yang paling sering diajukan
- Rata-rata waktu proses pengajuan

### 7.3 Kelola Pengajuan Surat
- Daftar semua pengajuan (filter: status, jenis surat, tanggal)
- Detail pengajuan: lihat data warga + dokumen yang diupload
- Aksi: **Setujui** (generate surat otomatis) / **Tolak** (wajib isi alasan) / **Tandai Diproses**
- Riwayat/log setiap perubahan status

### 7.4 Kelola Konten Website
- CRUD berita/pengumuman
- CRUD galeri foto
- Edit info profil desa & struktur organisasi
- Edit data statistik desa (jumlah penduduk, dll)

### 7.5 Kelola Template Surat
- Upload/edit template surat per jenis surat (dengan placeholder variabel seperti `{{nama}}`, `{{nik}}`, dll)

---

## 8. Data Model (Entitas Utama)

**Pengajuan Surat**
- id, kode_tiket, jenis_surat, nama, nik, no_kk, alamat, no_hp, email, keperluan, dokumen_pendukung[], status, catatan_admin, tanggal_pengajuan, tanggal_diproses

**Jenis Surat**
- id, nama_jenis, template_file, field_tambahan (jika ada field khusus per jenis surat)

**Admin/Perangkat Desa**
- id, nama, username, password (hashed), role, no_hp

**Berita**
- id, judul, isi, kategori, gambar, tanggal_publish, penulis

**Galeri**
- id, judul, file_media, tanggal_upload

**Statistik Desa**
- jumlah_penduduk, jumlah_kk, jumlah_rt, jumlah_rw, updated_at

---

## 9. Kebutuhan Non-Fungsional

| Aspek | Kebutuhan |
|---|---|
| **Keamanan** | Kode tiket harus acak & sulit ditebak; data NIK/KK terenkripsi atau minimal tidak ditampilkan penuh di halaman publik; admin wajib login dengan password ter-hash |
| **Performa** | Halaman utama dan form pengajuan harus ringan (load < 3 detik di koneksi 3G/4G desa) |
| **Kompatibilitas** | Responsive — mudah diakses dari HP (mayoritas warga akses lewat smartphone) |
| **Ketersediaan Data** | Backup database berkala (minimal mingguan) |
| **Aksesibilitas** | UI sederhana, bahasa Indonesia yang mudah dipahami semua kalangan usia |

---

## 10. Tech Stack (Ditetapkan)

Stack final: **Next.js + Vercel + Supabase** — full serverless, cocok untuk tim PKM karena tidak perlu maintain server sendiri dan tier gratis cukup untuk demo/produksi skala desa.

| Komponen | Pilihan | Keterangan |
|---|---|---|
| **Frontend + Backend** | Next.js (App Router) | Satu framework untuk halaman publik, dashboard admin, dan API Route/Server Actions — deploy sebagai satu project |
| **Hosting** | Vercel | Auto-deploy dari Git, serverless functions untuk API, gratis untuk tier awal |
| **Database** | Supabase (PostgreSQL) | Termasuk auto-generated REST API & realtime jika dibutuhkan |
| **Autentikasi Admin** | Supabase Auth | Email/password untuk perangkat desa; tidak dipakai untuk warga (sesuai alur tanpa login) |
| **Storage Dokumen** | Supabase Storage | Untuk upload foto KTP/KK dan file surat PDF hasil generate |
| **Generate PDF** | `@react-pdf/renderer` atau `pdf-lib` | Dijalankan di Next.js API Route/Server Action saat admin approve pengajuan |
| **QR Code** | Library `qrcode` (npm) | Generate saat surat diterbitkan, di-embed ke PDF |
| **Notifikasi WhatsApp** | Fonnte / Wablas (REST API) | Dipanggil dari Server Action setelah perubahan status; untuk MVP bisa disimulasikan dulu (cek Catatan poin 5) |
| **Styling** | Tailwind CSS | Cepat untuk membangun UI form dan dashboard |

### Catatan Arsitektur Serverless
- **Row Level Security (RLS) Supabase wajib diaktifkan** — karena warga akses data tanpa login, akses ke tabel `pengajuan_surat` dari sisi publik harus dibatasi hanya bisa **insert** (submit form) dan **select** dengan syarat kode tiket cocok (pakai Postgres function/RPC, bukan query langsung ke tabel agar kode tiket tidak bisa di-brute-force lewat query filter biasa)
- Gunakan **Supabase Service Role Key** hanya di server-side (Server Action/API Route), jangan pernah expose ke client
- Kode tiket digenerate di server (Server Action), bukan di client, agar random generator tidak bisa dimanipulasi
- File upload (KTP/KK) disimpan di Supabase Storage dengan bucket **private**, akses hanya lewat signed URL yang dibuat server-side

---

## 11. Metrik Keberhasilan (Success Metrics)

- Jumlah pengajuan surat yang berhasil diproses melalui sistem per bulan
- Rata-rata waktu proses pengajuan (dibandingkan proses manual sebelumnya)
- Jumlah kunjungan website profil desa
- Tingkat kepuasan warga (bisa diukur lewat survei sederhana pasca-implementasi)

## 12. Pengembangan Lanjutan (Future Enhancements)

- Integrasi pembayaran retribusi online
- Integrasi dengan Dukcapil untuk validasi NIK otomatis
- Aplikasi mobile (Android/iOS)
- Sistem antrian pengambilan surat fisik (jika masih perlu tanda tangan basah)

---

## Catatan untuk AI Agent

Stack: **Next.js (App Router) + Vercel + Supabase**. Saat mengimplementasikan berdasarkan PRD ini:

1. Prioritaskan alur **pengajuan surat tanpa login** dan **generate kode tiket** sebagai fitur inti (MVP)
2. Setup Supabase project dulu: buat tabel sesuai skema di bagian 8, aktifkan **RLS** di semua tabel sejak awal (jangan disable RLS untuk "gampang dulu")
3. Buat Postgres RPC function `get_pengajuan_by_kode_tiket(kode text)` untuk lookup status by kode tiket — jangan query langsung tabel dari client dengan filter `.eq('kode_tiket', ...)` karena itu bisa mengekspos struktur tabel
4. Kode tiket digenerate di **Server Action**, pakai kombinasi huruf+angka acak (misal `nanoid` atau custom generator), dan dicek keunikannya di database sebelum insert
5. Dashboard admin pakai **Supabase Auth** (email/password), proteksi route dengan middleware Next.js — cek session di setiap halaman `/admin/*`
6. Generate PDF surat dijalankan di server (Server Action/Route Handler), hasil PDF diupload ke Supabase Storage bucket private, lalu buatkan signed URL untuk didownload warga
7. Upload dokumen (KTP/KK) juga masuk bucket private di Supabase Storage, validasi tipe file (jpg/png/pdf) dan ukuran maks 2MB di sisi server
8. Untuk MVP/demo PKM, notifikasi WhatsApp bisa disimulasikan dulu (log ke tabel `notifikasi` di Supabase) jika integrasi gateway WA (Fonnte/Wablas) belum tersedia
9. Environment variable sensitif (Supabase Service Role Key, API key WA gateway) disimpan di Vercel Environment Variables, jangan pernah di-commit ke repo