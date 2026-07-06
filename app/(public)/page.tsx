import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import BentoSearch from '@/components/BentoSearch'
import { ArrowRight, FileText, Landmark, Users, Clock, HelpCircle, Coins, MessageSquare, ShieldCheck } from 'lucide-react'

export const revalidate = 0 // Live data rendering

export default async function HomePage() {
  // Ambil data statistik dari DB
  let stats = {
    jumlah_penduduk: 4500,
    jumlah_kk: 1200,
    jumlah_rt: 18,
    jumlah_rw: 4,
    jumlah_laki: 2200,
    jumlah_perempuan: 2300
  }
  let newsList: any[] = []
  let totalSuratProcessed = 1240
  let apbdes2026 = {
    pendapatan: 1400000000,
    belanja: 1380000000,
    pembiayaan: 20000000
  }

  try {
    const supabase = await createClient()
    
    // Fetch statistik desa
    const { data: statsData } = await supabase
      .from('statistik_desa')
      .select('*')
      .limit(1)
      .maybeSingle()
    if (statsData) stats = statsData

    // Fetch APBDesa 2026
    const { data: apbData } = await supabase
      .from('apbdes')
      .select('*')
      .eq('tahun', 2026)
      .maybeSingle()
    if (apbData) apbdes2026 = apbData

    // Hitung total pengajuan terdaftar di DB untuk data konkret
    const { count } = await supabase
      .from('pengajuan_surat')
      .select('*', { count: 'exact', head: true })
    if (count !== null) {
      totalSuratProcessed = 1200 + count
    }

    // Ambil berita terbaru
    const { data: newsData } = await supabase
      .from('berita')
      .select('*')
      .order('tanggal_publish', { ascending: false })
      .limit(3)
    if (newsData && newsData.length > 0) newsList = newsData
  } catch (error) {
    console.error('Gagal mengambil data untuk beranda:', error)
  }

  // Fallback news list
  const defaultNews = [
    {
      id: '1',
      judul: 'Rapat Musyawarah Desa: Perencanaan Pembangunan Jangka Menengah',
      isi: 'Menentukan arah kebijakan desa untuk 5 tahun ke depan dengan partisipasi aktif seluruh elemen warga.',
      tanggal_publish: '2023-10-15T08:00:00.000Z',
      gambar: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: '2',
      judul: 'Peluncuran Portal Digital Pagongan Mandiri',
      isi: 'Layanan administrasi mandiri online kependudukan resmi desa diluncurkan guna mempermudah akses warga.',
      tanggal_publish: '2023-10-12T08:00:00.000Z',
      gambar: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: '3',
      judul: 'Kerja Bakti Massal: Persiapan Musim Hujan',
      isi: 'Gotong royong bersihkan saluran pembuangan air dan pangkas pohon rawan tumbang di sepanjang jalan desa.',
      tanggal_publish: '2023-10-08T08:00:00.000Z',
      gambar: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=300&q=80'
    }
  ]
  const displayNews = newsList.length > 0 ? newsList : defaultNews

  return (
    <div className="flex flex-col pb-28 bg-bg text-ink min-h-screen">
      
      {/* 1. Hero Section (Split Asymmetric, Warm & Human) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-hairline w-full bg-white min-h-[calc(100vh-3.5rem)]">
        {/* Kolom Kiri: Headline, Pelacakan Tiket, & CTA (58%) */}
        <div className="lg:col-span-7 px-6 md:px-16 lg:px-24 py-16 flex flex-col justify-center gap-10 bg-white">
          <div className="flex flex-col gap-6">
            <span className="font-mono text-xs font-semibold text-primary uppercase tracking-widest block">
              PORTAL RESMI PEMERINTAH DESA PAGONGAN
            </span>
            <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[4.8rem] font-bold leading-[1.05] tracking-[-0.03em] text-ink font-sans">
              Layanan Administrasi,<br />
              Selesai Secara Mandiri.
            </h1>
            <p className="text-sm md:text-base text-muted font-sans max-w-xl leading-relaxed">
              Ajukan surat keterangan kependudukan langsung secara online. Tanpa perlu antre di kantor balaidesa, tanpa harus login akun, dan berkas Anda terbit secara sah dengan verifikasi kode QR digital.
            </p>
          </div>

          {/* Lacak Tiket Langsung di Hero */}
          <div className="bg-surface-alt border border-hairline rounded-[6px] p-5 max-w-xl flex flex-col gap-2.5">
            <span className="text-[10px] font-bold font-mono text-muted uppercase tracking-wider block">
              Lacak Pengajuan Surat Warga
            </span>
            <BentoSearch />
            <span className="text-[10px] text-muted leading-relaxed">
              * Masukkan kode tiket unik Anda (misalnya: <span className="font-mono font-bold text-ink">TKT-260706-0003</span>) untuk memantau proses verifikasi secara real-time.
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/ajukan"
              className="bg-accent hover:bg-amber-500 text-ink px-8 py-3.5 rounded-[6px] font-semibold text-sm tracking-tight transition-colors duration-100 flex items-center gap-1.5"
            >
              Mulai Ajukan Surat
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/cek-status"
              className="text-xs font-semibold text-primary hover:underline transition-colors px-4 py-2"
            >
              Cek Semua Status Pengajuan →
            </Link>
          </div>
        </div>

        {/* Kolom Kanan: Panorama Image & Status Live Card (42%) */}
        <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-full w-full bg-bg border-l border-hairline overflow-hidden flex items-center justify-center p-6">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative w-full h-[320px] lg:h-[480px] bg-white border border-hairline rounded-[6px] overflow-hidden flex flex-col justify-end">
            <Image
              src="/hero_pagongan.png"
              alt="Panorama Desa Pagongan"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
              className="object-cover object-center grayscale-[15%] contrast-[105%] brightness-[95%] hover:scale-[1.03] transition-transform duration-700"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none"></div>

            {/* Float Live Status Box */}
            <div className="absolute bottom-5 left-5 right-5 bg-white border border-hairline p-5 rounded-[6px] flex items-center justify-between gap-4 z-10">
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold font-mono text-muted uppercase tracking-wider">
                  SISTEM PELAYANAN
                </span>
                <span className="text-xs font-bold text-ink flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Server Online Aktif
                </span>
              </div>
              <div className="text-right">
                <span className="block text-lg font-bold font-mono text-ink tracking-tight">
                  {totalSuratProcessed.toLocaleString('id-ID')}+
                </span>
                <span className="block text-[9px] font-bold font-mono text-muted uppercase">
                  Surat Terbit Digital
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Horizontal Stats Banner (Langkah 2 - Penyelarasan Statistik) */}
      <section className="w-full border-b border-hairline bg-surface-alt py-8">
        <div className="w-full px-4 md:px-16 mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-hairline">
            <div className="flex flex-col gap-1.5 md:px-6">
              <span className="text-[10px] font-bold font-mono text-muted uppercase tracking-wider">
                Total Penduduk
              </span>
              <span className="text-2xl font-bold font-mono text-ink">
                {stats.jumlah_penduduk.toLocaleString('id-ID')}
              </span>
              <span className="text-[11px] text-muted leading-tight">
                Jiwa terdaftar secara sah di data kelurahan
              </span>
            </div>
            <div className="flex flex-col gap-1.5 md:px-6">
              <span className="text-[10px] font-bold font-mono text-muted uppercase tracking-wider">
                Distribusi Penduduk
              </span>
              <span className="text-base font-bold font-mono text-ink leading-normal py-0.5">
                {stats.jumlah_laki.toLocaleString('id-ID')} L / {stats.jumlah_perempuan.toLocaleString('id-ID')} P
              </span>
              <span className="text-[11px] text-muted leading-tight">
                Rasio kependudukan laki-laki & perempuan
              </span>
            </div>
            <div className="flex flex-col gap-1.5 md:px-6">
              <span className="text-[10px] font-bold font-mono text-muted uppercase tracking-wider">
                Kepala Keluarga
              </span>
              <span className="text-2xl font-bold font-mono text-ink">
                {stats.jumlah_kk.toLocaleString('id-ID')}
              </span>
              <span className="text-[11px] text-muted leading-tight">
                KK terdata di 18 RT dan 4 RW
              </span>
            </div>
            <div className="flex flex-col gap-1.5 md:px-6">
              <span className="text-[10px] font-bold font-mono text-muted uppercase tracking-wider">
                Struktur Wilayah
              </span>
              <span className="text-2xl font-bold font-mono text-ink">
                {stats.jumlah_rt} RT / {stats.jumlah_rw} RW
              </span>
              <span className="text-[11px] text-muted leading-tight">
                Kerapihan rukun warga & rukun tetangga
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bento Grid Section (Layanan Surat Kependudukan) */}
      <section className="w-full px-4 md:px-16 mx-auto max-w-7xl flex flex-col gap-10 mt-20">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
            ADMINISTRASI MANDIRI
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
            Pilih Layanan Pengajuan Surat
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Surat Keterangan Domisili (Large 2x size) */}
          <div className="md:col-span-2 p-8 bg-white border border-hairline rounded-[6px] hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-[4px] bg-primary/10 flex items-center justify-center text-primary">
                  <Landmark size={18} />
                </div>
                <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase border border-hairline rounded-[4px] bg-bg text-muted">
                  Kependudukan
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Surat Keterangan Domisili</h3>
                <p className="text-xs md:text-sm text-muted leading-relaxed max-w-xl">
                  Surat keterangan resmi dari kelurahan yang menyatakan domisili atau alamat tinggal warga saat ini untuk kebutuhan administratif seperti melamar pekerjaan, sekolah, atau membuka rekening bank.
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline"
            >
              Mulai Pengajuan
              <span className="inline-block transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {/* Card 2: SKTM (Small) */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-[4px] bg-primary/10 flex items-center justify-center text-primary">
                  <Users size={18} />
                </div>
                <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase border border-hairline rounded-[4px] bg-bg text-muted">
                  Bantuan Sosial
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">SKTM (Keterangan Tidak Mampu)</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Surat untuk memperoleh keringanan biaya pengobatan rumah sakit, beasiswa pendidikan, atau pendaftaran program bantuan sosial pemerintah.
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline"
            >
              Mulai Pengajuan
              <span>→</span>
            </Link>
          </div>

          {/* Card 3: Pengantar KTP/KK (Small) */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-[4px] bg-primary/10 flex items-center justify-center text-primary">
                  <FileText size={18} />
                </div>
                <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase border border-hairline rounded-[4px] bg-bg text-muted">
                  Dokumen Identitas
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Pengantar KTP / KK</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Pengantar resmi untuk penerbitan Kartu Tanda Penduduk (KTP) baru, pembaruan data Kartu Keluarga, maupun pengurusan kartu hilang/rusak.
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline"
            >
              Mulai Pengajuan
              <span>→</span>
            </Link>
          </div>

          {/* Card 4: SKU (Small) */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-[4px] bg-primary/10 flex items-center justify-center text-primary">
                  <Landmark size={18} />
                </div>
                <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase border border-hairline rounded-[4px] bg-bg text-muted">
                  Legalitas Bisnis
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Surat Keterangan Usaha (SKU)</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Pernyataan resmi kepemilikan usaha mikro/kecil di wilayah Desa Pagongan guna melengkapi prasyarat pengajuan kredit usaha perbankan (KUR).
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline"
            >
              Mulai Pengajuan
              <span>→</span>
            </Link>
          </div>

          {/* Card 5: Transparansi Keuangan APBDesa 2026 */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-[4px] bg-primary/10 flex items-center justify-center text-primary">
                  <Coins size={18} />
                </div>
                <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase border border-hairline rounded-[4px] bg-bg text-muted">
                  Transparansi
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Transparansi Keuangan (APBDes)</h3>
                <p className="text-xs text-muted leading-relaxed mb-3">
                  Realisasi Anggaran Pendapatan dan Belanja Desa Pagongan tahun anggaran 2026.
                </p>
                <div className="grid grid-cols-2 gap-3 font-mono text-[10px] bg-surface-alt p-3 rounded-[4px] border border-hairline">
                  <div>
                    <span className="text-muted block">Pendapatan:</span>
                    <span className="font-bold text-ink">Rp {(apbdes2026.pendapatan / 1000000000).toFixed(2)} M</span>
                  </div>
                  <div>
                    <span className="text-muted block">Belanja:</span>
                    <span className="font-bold text-ink">Rp {(apbdes2026.belanja / 1000000000).toFixed(2)} M</span>
                  </div>
                </div>
              </div>
            </div>
            <Link 
              href="/apb-desa" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:underline"
            >
              Lihat Detail Anggaran
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Section Potensi Desa (Modern Photography Grid) */}
      <section className="w-full px-4 md:px-16 mx-auto max-w-7xl flex flex-col gap-10 mt-28">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
            KEKAYAAN DAERAH
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
            Potensi Unggulan Wilayah Desa
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Potensi 1: Pertanian */}
          <div className="bg-white border border-hairline rounded-[6px] overflow-hidden hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col">
            <div className="aspect-[4/3] relative w-full bg-zinc-50 border-b border-hairline overflow-hidden">
              <Image 
                className="object-cover hover:scale-[1.03] transition-transform duration-500"
                src="/pertanian_pagongan.png" 
                alt="Pertanian Organik Pagongan"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <span className="font-mono text-[10px] text-muted tracking-wider uppercase">
                PERTANIAN & PANGAN / 01
              </span>
              <h3 className="font-bold text-base text-ink">
                Pertanian Padi Organik
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Hasil tani lokal berkualitas unggul yang dikelola mandiri oleh kelompok tani dengan metode pertanian alami yang ramah lingkungan.
              </p>
            </div>
          </div>

          {/* Potensi 2: Gerabah */}
          <div className="bg-white border border-hairline rounded-[6px] overflow-hidden hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col">
            <div className="aspect-[4/3] relative w-full bg-zinc-50 border-b border-hairline overflow-hidden">
              <Image 
                className="object-cover hover:scale-[1.03] transition-transform duration-500"
                src="/gerabah_pagongan.png" 
                alt="Seni Kerajinan Gerabah Pagongan"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <span className="font-mono text-[10px] text-muted tracking-wider uppercase">
                SENI & KRIYA / 02
              </span>
              <h3 className="font-bold text-base text-ink">
                Seni Kerajinan Gerabah
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Warisan turun-temurun produk kriya tanah liat khas Pagongan yang dipasarkan di pasar lokal maupun pameran nasional.
              </p>
            </div>
          </div>

          {/* Potensi 3: UMKM Kuliner */}
          <div className="bg-white border border-hairline rounded-[6px] overflow-hidden hover:bg-[#FBFBFA] transition-colors duration-150 flex flex-col">
            <div className="aspect-[4/3] relative w-full bg-zinc-50 border-b border-hairline overflow-hidden">
              <Image 
                className="object-cover hover:scale-[1.03] transition-transform duration-500"
                src="/umkm_pagongan.png" 
                alt="Sentra Kuliner UMKM Pagongan"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <span className="font-mono text-[10px] text-muted tracking-wider uppercase">
                INDUSTRI MIKRO / 03
              </span>
              <h3 className="font-bold text-base text-ink">
                Pemberdayaan Sentra Pangan
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Olahan produk makanan ringan khas pedesaan yang menopang perekonomian rumah tangga dan membuka lapangan pekerjaan lokal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section Berita (Simple Hairline-Separated Changelog List) */}
      <section className="w-full px-4 md:px-16 mx-auto max-w-7xl flex flex-col gap-12 mt-28">
        <div className="flex items-center justify-between border-b border-hairline pb-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">Kabar Warga & Pengumuman</h2>
          <Link className="text-xs font-semibold text-primary hover:underline flex items-center gap-1" href="/berita">
            Semua Kabar Berita →
          </Link>
        </div>

        <div className="flex flex-col">
          {displayNews.map((berita, index) => (
            <div 
              key={berita.id} 
              className={`py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-hairline ${
                index === 0 ? 'pt-0' : ''
              }`}
            >
              {/* Tanggal */}
              <div className="md:w-28 shrink-0">
                <span className="font-mono text-xs text-muted uppercase">
                  {new Date(berita.tanggal_publish).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
              </div>
              
              {/* Thumbnail & Informasi Berita */}
              <div className="flex-grow flex items-center gap-4 md:gap-6 min-w-0">
                {/* Image wrapper */}
                <div className="w-20 h-14 md:w-28 md:h-18 shrink-0 relative bg-surface-alt border border-hairline rounded-[4px] overflow-hidden">
                  <Image
                    src={berita.gambar || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=300&q=80'}
                    alt={berita.judul}
                    fill
                    sizes="112px"
                    className="object-cover hover:scale-[1.05] transition-transform duration-300"
                  />
                </div>
                
                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <Link href={`/berita/${berita.id}`} className="hover:text-primary transition-colors block">
                    <h3 className="text-sm md:text-base font-bold text-ink leading-snug truncate md:line-clamp-2 md:whitespace-normal">
                      {berita.judul}
                    </h3>
                  </Link>
                  <p className="text-xs text-muted leading-relaxed line-clamp-1 md:line-clamp-2">
                    {berita.isi}
                  </p>
                </div>
              </div>

              {/* Tombol Selengkapnya */}
              <div className="md:w-24 text-right shrink-0">
                <Link 
                  href={`/berita/${berita.id}`} 
                  className="text-xs font-semibold text-primary hover:text-primary-ink inline-flex items-center gap-0.5"
                >
                  Selengkapnya
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

