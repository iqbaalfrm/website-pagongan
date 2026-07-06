import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import BentoSearch from '@/components/BentoSearch'
import { ArrowRight, FileText, Landmark, Users, Clock, HelpCircle } from 'lucide-react'

export const revalidate = 0 // Live data rendering

export default async function HomePage() {
  // Ambil data statistik dari DB
  let stats = {
    jumlah_penduduk: 4500,
    jumlah_kk: 1200,
    jumlah_rt: 18,
    jumlah_rw: 4
  }
  let newsList: any[] = []
  let totalSuratProcessed = 1240

  try {
    const supabase = await createClient()
    const { data: statsData } = await supabase
      .from('statistik_desa')
      .select('*')
      .limit(1)
      .maybeSingle()
    if (statsData) stats = statsData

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
    console.error('Gagal mengambil data untuk beranda SaaS:', error)
  }

  // Fallback news list
  const defaultNews = [
    {
      id: '1',
      judul: 'Rapat Musyawarah Desa: Perencanaan Pembangunan Jangka Menengah',
      isi: 'Menentukan arah kebijakan desa untuk 5 tahun ke depan dengan partisipasi aktif seluruh elemen warga.',
      tanggal_publish: '2023-10-15T08:00:00.000Z'
    },
    {
      id: '2',
      judul: 'Peluncuran Portal Digital Pagongan Mandiri',
      isi: 'Layanan administrasi mandiri online kependudukan resmi desa diluncurkan guna mempermudah akses warga.',
      tanggal_publish: '2023-10-12T08:00:00.000Z'
    },
    {
      id: '3',
      judul: 'Kerja Bakti Massal: Persiapan Musim Hujan',
      isi: 'Gotong royong bersihkan saluran pembuangan air dan pangkas pohon rawan tumbang di sepanjang jalan desa.',
      tanggal_publish: '2023-10-08T08:00:00.000Z'
    }
  ]
  const displayNews = newsList.length > 0 ? newsList : defaultNews

  return (
    <div className="flex flex-col gap-28 pb-28 bg-bg text-ink min-h-screen">
      
      {/* 1. Hero Section (Split Asymmetric, Full-Bleed) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-hairline w-full bg-[#FAFAF9] min-h-[calc(100vh-3.5rem)]">
        {/* Kolom Kiri: Headline & CTA (55%) */}
        <div className="lg:col-span-7 px-4 md:px-16 lg:px-24 py-16 flex flex-col justify-center gap-12 bg-[#FAFAF9]">
          <div className="flex flex-col gap-6">
            <span className="font-mono text-xs font-semibold text-muted uppercase tracking-widest">
              Desa Pagongan, Kec. Talang, Tegal
            </span>
            <h1 className="text-[2.75rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[5.5rem] font-bold leading-[1.02] tracking-[-0.03em] text-ink font-sans">
              Layanan Desa,<br />
              Selesai Online.
            </h1>
            <p className="text-sm md:text-base text-muted font-sans max-w-md leading-relaxed">
              Ajukan surat keterangan mandiri langsung dari ponsel Anda. Tanpa antrean kantor balaidesa, tanpa perlu masuk akun. Berkas terverifikasi digital.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4">
            <Link
              href="/ajukan"
              className="bg-accent hover:bg-amber-500 text-ink px-8 py-3.5 rounded-[6px] font-semibold text-sm tracking-tight transition-colors duration-100 flex items-center gap-1.5"
            >
              Ajukan Surat
            </Link>
            <Link
              href="/cek-status"
              className="text-xs font-medium text-muted hover:text-ink underline underline-offset-4 transition-colors"
            >
              Cek status pengajuan →
            </Link>
          </div>
        </div>

        {/* Kolom Kanan: Solid Green Block (45%) */}
        <div className="lg:col-span-5 bg-primary px-8 py-16 flex flex-col justify-center items-center text-center gap-4 min-h-[300px] lg:min-h-auto">
          <span className="font-mono text-white text-[4.5rem] sm:text-[6rem] md:text-[7.5rem] font-bold leading-none tracking-tighter">
            {totalSuratProcessed.toLocaleString('id-ID')}+
          </span>
          <span className="text-white/80 font-sans text-xs md:text-sm max-w-[200px] uppercase font-bold tracking-wider leading-relaxed">
            Surat diproses tahun ini
          </span>
        </div>
      </section>

      {/* 2. Bento Grid Section (Layanan Surat) */}
      <section className="w-full px-4 md:px-16 mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
            Administrasi Mandiri
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
            Pilih Jenis Surat
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Surat Keterangan Domisili (Large 2x size) */}
          <div className="md:col-span-2 p-8 bg-white border border-hairline rounded-[6px] hover:bg-surface-alt snappy-transition flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-4">
              <div className="w-9 h-9 rounded-sm bg-primary/10 flex items-center justify-center text-primary">
                <Landmark size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Surat Keterangan Domisili</h3>
                <p className="text-xs md:text-sm text-muted leading-relaxed max-w-md">
                  Pengantar resmi kependudukan yang menerangkan keabsahan alamat tinggal warga untuk kebutuhan pekerjaan, pembukaan rekening bank, atau sekolah.
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:text-primary-ink"
            >
              Mulai Ajukan Berkas
              <span className="inline-block transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {/* Card 2: SKTM (Small) */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-surface-alt snappy-transition flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-4">
              <div className="w-9 h-9 rounded-sm bg-primary/10 flex items-center justify-center text-primary">
                <Users size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">SKTM</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Surat Keterangan Tidak Mampu untuk keringanan medis, pengajuan beasiswa, atau program bantuan sosial.
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:text-primary-ink"
            >
              Mulai Ajukan Berkas
              <span>→</span>
            </Link>
          </div>

          {/* Card 3: Pengantar KTP/KK (Small) */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-surface-alt snappy-transition flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-4">
              <div className="w-9 h-9 rounded-sm bg-primary/10 flex items-center justify-center text-primary">
                <FileText size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Pengantar KTP / KK</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Surat pengantar permohonan penerbitan identitas KTP baru, pergantian KTP rusak/hilang, maupun pembaruan data Kartu Keluarga.
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:text-primary-ink"
            >
              Mulai Ajukan Berkas
              <span>→</span>
            </Link>
          </div>

          {/* Card 4: Surat Usaha (Small) */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-surface-alt snappy-transition flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-4">
              <div className="w-9 h-9 rounded-sm bg-primary/10 flex items-center justify-center text-primary">
                <Landmark size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Surat Izin Usaha</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Legalitas resmi keterangan usaha mikro/menengah dari kelurahan untuk syarat pengajuan kredit usaha mikro (KUR).
                </p>
              </div>
            </div>
            <Link 
              href="/ajukan" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:text-primary-ink"
            >
              Mulai Ajukan Berkas
              <span>→</span>
            </Link>
          </div>

          {/* Card 5: Statistik Demografi Ringkas */}
          <div className="p-8 bg-white border border-hairline rounded-[6px] hover:bg-surface-alt snappy-transition flex flex-col justify-between gap-8 group">
            <div className="flex flex-col gap-4">
              <div className="w-9 h-9 rounded-sm bg-primary/10 flex items-center justify-center text-primary">
                <Clock size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-2">Demografi Wilayah</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Menjaga transparansi data kependudukan desa secara aktual.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-3 font-mono text-xs">
                  <div>
                    <span className="text-muted block">Penduduk:</span>
                    <span className="font-bold text-ink">{stats.jumlah_penduduk} jiwa</span>
                  </div>
                  <div>
                    <span className="text-muted block">RT / RW:</span>
                    <span className="font-bold text-ink">{stats.jumlah_rt} / {stats.jumlah_rw}</span>
                  </div>
                </div>
              </div>
            </div>
            <Link 
              href="/profil" 
              className="text-xs font-bold text-primary flex items-center gap-1 group-hover:text-primary-ink"
            >
              Lihat Profil Lengkap
              <span>→</span>
            </Link>
          </div>

          {/* Card 6: Cek Status Pengajuan (Wide Horizontal memanjang) */}
          <div className="md:col-span-3 p-8 bg-[#F2F1EE] border border-hairline rounded-[6px] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex flex-col gap-1.5">
              <h3 className="text-lg font-bold text-ink">Cek Status Pengajuan Surat</h3>
              <p className="text-xs text-muted max-w-md">
                Sudah mengajukan berkas? Masukkan kode tiket acak unik Anda di sini untuk melihat status persetujuan berkas dinas.
              </p>
            </div>
            <BentoSearch />
          </div>
        </div>
      </section>

      {/* 3. Section Potensi Desa (Digital Product Catalog style) */}
      <section className="w-full px-4 md:px-16 mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
            Kekayaan Daerah
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
            Potensi Unggulan Desa
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Item 1 */}
          <div className="bg-white border border-hairline rounded-[6px] overflow-hidden hover:bg-surface-alt snappy-transition flex flex-col">
            <div className="aspect-square relative w-full bg-zinc-50 border-b border-hairline">
              <img 
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbYHIp8Zwohr7MN85W-GUYXjYKxB7R0EIuN_Ec_VbWAelMhHvIvt_lIbKbLubRg7U6GU6inOyT0Y7wnvneHw1Fz43sVoJX79g3HYA_a-xlwXrSkoQSCDSWXg6ZSAlYte0ijEsfM5rjwJdhLllrEc0M_ploZcy4B4qAErK8bXoz-g1gD5DmD8ZjK7tEhHjQEMlBqHjpv6d7VNVvsnqw2K4-1ASXM729N5NYEm9Z2BhV8QnwOAy6MWSE" 
                alt="Pertanian Organik"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <span className="font-mono text-[10px] text-muted tracking-wider uppercase">
                PERTANIAN / 01
              </span>
              <h3 className="font-bold text-base text-ink">
                Pertanian Organik Terasering
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Hasil padi lokal yang dikelola dengan metode pengairan terasering tradisional yang ramah lingkungan.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="bg-white border border-hairline rounded-[6px] overflow-hidden hover:bg-surface-alt snappy-transition flex flex-col">
            <div className="aspect-square relative w-full bg-zinc-50 border-b border-hairline">
              <img 
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDItomcHiUHjK9caj1ijm_4WjckILWDhFTF2KEZeqwkNKq0HeYkpDWs_zCjCgCE_nm3_SbWom-ANzfoTNE33ehTj7XOPITaArlV4ej3ZrW4Z9SMa62H8zrt2gGZ-QCPM8FKX_pD9JWmC_bBdk0bJPKDiuNjFh3nXB9FcSA_T5Kr9U2fyFFPbouRHMUKAF-sNnh9JB3H1u1yMEgvOH4lItPUz8oFykEehc6AR_SypI1jxdEPwIJwcwJ" 
                alt="Kerajinan Gerabah"
              />
            </div>
            <div className="p-6 flex flex-col gap-3">
              <span className="font-mono text-[10px] text-muted tracking-wider uppercase">
                KERAJINAN / 02
              </span>
              <h3 className="font-bold text-base text-ink">
                Seni Kerajinan Gerabah
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Pengembangan kriya tanah liat khas Pagongan yang menembus pasar luar kota dan pameran kriya nasional.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="bg-white border border-hairline rounded-[6px] overflow-hidden hover:bg-surface-alt snappy-transition flex flex-col">
            <div className="aspect-square relative w-full bg-zinc-50 border-b border-hairline">
              <img 
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXqBYgIvj5M8oxdlyfPwihyxWjdvOoq_w5CN3b1UxjAia_NLgWuj6vH6JaGpHFoI4T2p4-hz82uwNhPuF3wVAe3djUeIB6BRHEwnL6HTBgZkdn6Lm45Vg_nebztqFPrwdQkVF1W3Jx-NY-Orhp-8kj39M8NPNFyTxkH-cq4hKrgpxwqAnswNtPNJ_FwZVvuy_uFFBQhTF0Xm3r8ms70G_eKRzbKVWT3UWLPj8ZO9KVVWGQLKa7RqY7" 
                alt="Inovasi UMKM"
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
                Pemberdayaan kelompok usaha makanan olahan warga guna menggerakkan perekonomian mikro di wilayah kelurahan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section Berita (Simple Hairline-Separated List) */}
      <section className="w-full px-4 md:px-16 mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex items-center justify-between border-b border-hairline pb-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">Kabar Warga & Pengumuman</h2>
          <Link className="text-xs font-semibold text-primary hover:underline flex items-center gap-1" href="/berita">
            Semua Pengumuman →
          </Link>
        </div>

        <div className="flex flex-col">
          {displayNews.map((berita, index) => (
            <div 
              key={berita.id} 
              className={`py-8 flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-hairline ${
                index === 0 ? 'pt-0' : ''
              }`}
            >
              <div className="md:w-36 shrink-0">
                <span className="font-mono text-xs text-muted uppercase">
                  {new Date(berita.tanggal_publish).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex-grow flex flex-col gap-2 max-w-2xl">
                <Link href={`/berita/${berita.id}`} className="hover:text-primary transition-colors">
                  <h3 className="text-base md:text-lg font-bold text-ink font-sans leading-snug">
                    {berita.judul}
                  </h3>
                </Link>
                <p className="text-xs md:text-sm text-muted leading-relaxed line-clamp-2">
                  {berita.isi}
                </p>
              </div>
              <div className="md:w-28 text-right">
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
