# Design Guide — Website & Sistem Surat Desa Pagongan

**Tujuan dokumen ini:** jadi acuan visual untuk AI agent supaya hasil desain konsisten, terasa "milik Desa Pagongan", dan bukan tampilan generik/template AI.

---

## 0. Kenapa Harus Dihindari — "AI Slop" yang Sering Muncul

Kalau tidak diarahkan, AI code generator cenderung jatuh ke salah satu dari 3 pola default ini. **Hindari ketiganya:**

1. Background krem (`#F4F1EA`) + font serif tebal kontras tinggi + aksen oranye terracotta (`#D97757`)
2. Background hitam pekat + satu aksen neon (hijau stabilo/vermilion)
3. Layout ala koran — garis tipis (hairline), sudut kotak tajam (radius 0), kolom rapat gaya broadsheet

Ketiganya "aman" tapi tidak ada hubungannya dengan Desa Pagongan atau Tegal. Desain di bawah ini digali dari hal yang nyata dan konkret dari sana: **sawah bertingkat (terasering), stempel/cap desa di surat resmi, dan warna gerabah/teh poci Tegal.**

---

## 1. Konsep & Arah Visual

**Subjek konkret:** desa agraris di Tegal — sawah, birokrasi desa yang hangat tapi tetap resmi, warga lintas usia (termasuk lansia yang akses lewat HP).

**Rasa yang ingin dibangun:** *terpercaya, hangat, rapi* — bukan "startup teknologi", juga bukan "situs pemerintahan kaku formil". Pikirkan: kantor desa yang bersih, ramah, dan jelas prosesnya.

**Elemen tanda tangan (signature element):** **motif stempel desa** — bentuk lingkaran cap resmi ala surat-surat desa asli. Dipakai ulang secara konsisten sebagai:
- Ikon status "Surat Disetujui" (dengan animasi stempel "cap!" turun saat status berubah)
- Elemen dekoratif di logo/header
- Watermark tipis di halaman verifikasi QR code surat

Ini masuk akal karena **surat desa asli memang selalu ada cap/stempel** — jadi elemen ini bukan dekorasi kosong, tapi merepresentasikan keaslian dokumen.

---

## 2. Palet Warna

| Token | Hex | Kegunaan |
|---|---|---|
| `--color-primary` | `#2C4A3B` | Hijau sawah tua — header, navigasi, tombol utama |
| `--color-primary-light` | `#4A6B54` | Hover state, elemen sekunder dari primary |
| `--color-accent` | `#C9A227` | Kuning padi menguning (padi siap panen) — CTA penting, highlight status disetujui |
| `--color-clay` | `#8B5E34` | Coklat gerabah/teh poci — aksen hangat, ikon, border kartu |
| `--color-bg` | `#F1F3EC` | Sage terang keabu-abuan — background utama (BUKAN krem `#F4F1EA`) |
| `--color-surface` | `#FFFFFF` | Kartu, form, modal |
| `--color-ink` | `#1B2420` | Teks utama — hitam kehijauan, bukan hitam pekat |
| `--color-muted` | `#5C6B62` | Teks sekunder, caption |
| `--color-danger` | `#A13D2D` | Status ditolak/error (bukan merah generik, selaras palet) |
| `--color-success` | `#2C4A3B` | Status disetujui (pakai primary, bukan hijau neon) |

**Kenapa ini bukan default:** hijau sawah dan kuning padi diambil langsung dari lanskap agraris Tegal, bukan palet "brand netral" yang bisa dipakai produk apa saja.

---

## 3. Tipografi

| Peran | Font | Alasan |
|---|---|---|
| **Display** (judul besar, hero) | `Newsreader` (Google Fonts) | Serif hangat dengan karakter, tidak seumum Playfair/Fraunces yang sering dipakai AI |
| **Body & UI** | `Plus Jakarta Sans` | Typeface buatan Indonesia (awalnya untuk branding Jakarta) — pas untuk konteks lokal, sangat legible di HP |
| **Data/Kode** (kode tiket, NIK, nomor surat) | `IBM Plex Mono` | Kesan "dicetak/struk resmi", memperkuat rasa kode tiket sebagai bukti sah |

**Skala tipe (contoh, dalam rem):**
```
--text-hero: 3rem / line-height 1.1 / Newsreader 500
--text-h1: 2.25rem / Newsreader 500
--text-h2: 1.5rem / Newsreader 500
--text-body: 1rem / Plus Jakarta Sans 400
--text-caption: 0.875rem / Plus Jakarta Sans 400, --color-muted
--text-code: 1.125rem / IBM Plex Mono 500, letter-spacing 0.05em (khusus kode tiket)
```

---

## 4. Layout & Struktur

### Hero (Beranda)
**Jangan** pakai pola template "judul besar + 3 angka statistik + gradient". Sebagai gantinya:

```
┌─────────────────────────────────────────┐
│  [Logo Desa]         Beranda Profil ... │ ← nav tipis, background primary
├─────────────────────────────────────────┤
│                                           │
│   Selamat Datang di                      │
│   Desa Pagongan                          │  ← headline Newsreader besar
│   Kecamatan Talang, Kabupaten Tegal      │
│                                           │
│   [Ajukan Surat →]  [Lihat Profil Desa]  │  ← CTA ganda, jelas 2 tujuan utama
│                                           │
│   ░░░ ilustrasi garis sawah terasering ░░│  ← signature motif sbg divider bawah hero
└─────────────────────────────────────────┘
```

Motif garis sawah terasering (SVG sederhana, bentuk garis melengkung bertingkat) dipakai sebagai **pembatas antar-section** di seluruh halaman — pengganti garis lurus/hairline biasa. Ini elemen struktural yang "berbicara" tentang identitas desa, bukan dekorasi acak.

### Alur Pengajuan Surat (gunakan numbered steps — SAH dipakai di sini)
Karena ini memang proses berurutan nyata (bukan dekorasi), boleh pakai angka:

```
① Isi Form  →  ② Dapat Kode Tiket  →  ③ Cek Status  →  ④ Unduh Surat
```

Tampilkan sebagai stepper horizontal di halaman "Ajukan Surat", dengan step aktif di-highlight warna `--color-accent`.

### Kartu Status Pengajuan
```
┌────────────────────────────┐
│  PGN-2026-7X3K              │ ← font mono, tracking lebar
│  Surat Keterangan Domisili   │
│                              │
│  🟡 Diproses                 │ ← badge warna sesuai status
│  Diajukan: 3 Juli 2026       │
└────────────────────────────┘
```
Saat status → **Disetujui**, tampilkan animasi ringan: ikon stempel "turun dan menempel" (scale + rotate kecil, durasi ~400ms, sekali saja, hormati `prefers-reduced-motion`).

---

## 5. Komponen Kunci

- **Tombol utama:** solid `--color-primary`, radius sedang (8px — bukan 0 ala koran, bukan pill penuh), teks putih, hover ke `--color-primary-light`
- **Tombol CTA prioritas** (mis. "Ajukan Surat"): solid `--color-accent`, teks `--color-ink` (kontras lebih baik di kuning daripada putih)
- **Badge status:**
  - Diajukan → abu netral
  - Diproses → `--color-accent` (kuning, muted)
  - Disetujui → `--color-primary` + ikon stempel kecil
  - Ditolak → `--color-danger`
- **Form input:** border tipis `--color-muted` 1px, radius 6px, focus ring `--color-accent` 2px (perhatikan kontras aksesibilitas)
- **Kartu (UMKM, berita, potensi desa):** border kiri 3px `--color-clay` sebagai aksen, bukan shadow berat

---

## 6. Motion — Secukupnya, Jangan Berlebihan

Yang **boleh** dipakai (satu-satu, jangan ditumpuk):
- Animasi stempel saat surat disetujui (satu-satunya momen animasi "besar" di seluruh web)
- Fade-in halus saat scroll ke section Potensi Desa/Galeri (subtle, ~200ms)
- Hover state tombol (transisi warna 150ms)

Yang **tidak perlu**:
- Parallax
- Animasi partikel/gradient bergerak di background
- Semua elemen fade-in satu-satu bergantian (bikin lambat, terkesan "template AI")

Selalu tambahkan `@media (prefers-reduced-motion: reduce)` untuk menonaktifkan animasi non-esensial.

---

## 7. Nada Tulisan (Microcopy)

- Bahasa Indonesia yang jelas dan hangat, hindari istilah teknis birokrasi berlebihan
- Sebutkan aksi dengan kata kerja aktif dan konsisten: kalau tombolnya "Ajukan Surat", notifikasi/hasil juga pakai kata "diajukan" (bukan "submitted" atau "dikirim" berubah-ubah)
- Pesan error jelas, tidak menyalahkan, langsung kasih solusi:
  - ❌ "Terjadi kesalahan"
  - ✅ "Nomor KK harus 16 digit. Coba periksa lagi ya."
- Halaman kosong (misal belum ada berita) diarahkan untuk aksi, bukan cuma "Tidak ada data":
  - ✅ "Belum ada pengumuman baru. Admin bisa tambahkan lewat menu Kelola Berita."

---

## 8. Token Siap Pakai (Tailwind / CSS Variables)

```css
:root {
  --color-primary: #2C4A3B;
  --color-primary-light: #4A6B54;
  --color-accent: #C9A227;
  --color-clay: #8B5E34;
  --color-bg: #F1F3EC;
  --color-surface: #FFFFFF;
  --color-ink: #1B2420;
  --color-muted: #5C6B62;
  --color-danger: #A13D2D;
  --color-success: #2C4A3B;

  --font-display: 'Newsreader', serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
}
```

Tambahkan ke `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: { DEFAULT: '#2C4A3B', light: '#4A6B54' },
      accent: '#C9A227',
      clay: '#8B5E34',
      bg: '#F1F3EC',
      ink: '#1B2420',
      muted: '#5C6B62',
      danger: '#A13D2D',
    },
    fontFamily: {
      display: ['Newsreader', 'serif'],
      body: ['Plus Jakarta Sans', 'sans-serif'],
      mono: ['IBM Plex Mono', 'monospace'],
    },
  },
}
```

---

## 9. Checklist Anti-AI-Slop (cek sebelum dianggap "selesai")

- [ ] Background bukan krem `#F4F1EA` atau hitam pekat polos
- [ ] Tidak ada gradient oranye/ungu generik tanpa alasan
- [ ] Font display bukan Playfair Display/Fraunces default
- [ ] Numbered markers (①②③) hanya dipakai untuk proses yang memang berurutan
- [ ] Ada minimal 1 elemen visual yang benar-benar spesifik ke Desa Pagongan/Tegal (motif stempel/sawah), bukan ilustrasi generik "desa" dari stock asset
- [ ] Animasi tidak berlebihan — maksimal 1 momen animasi yang "berbicara", sisanya tenang
- [ ] Kontras warna teks vs background lolos AA (terutama teks di atas `--color-accent`)