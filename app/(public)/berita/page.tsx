import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { Calendar, User, Landmark, Tag } from 'lucide-react'

export const revalidate = 0 // Disable cache to show live updates

const categories = ['Semua', 'Kegiatan', 'Pengumuman', 'Info Penting']

interface Props {
  searchParams: Promise<{ kategori?: string }>
}

export default async function BeritaPage({ searchParams }: Props) {
  const resolvedParams = await searchParams
  const activeKategori = resolvedParams.kategori || 'Semua'

  let beritaList: any[] = []

  try {
    const supabase = await createClient()
    let query = supabase
      .from('berita')
      .select('*')
      .order('tanggal_publish', { ascending: false })

    if (activeKategori !== 'Semua') {
      query = query.eq('kategori', activeKategori)
    }

    const { data } = await query
    if (data) beritaList = data
  } catch (error) {
    console.error('Gagal mengambil data berita:', error)
  }

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Kabar & Pengumuman Desa</h1>
          <p className="text-sm md:text-base text-emerald-200 max-w-xl mx-auto">
            Temukan berita terhangat seputar kegiatan desa, program pemerintah, dan pengumuman penting bagi warga Desa Pagongan.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 dark:border-zinc-700 pb-6">
          <Tag size={16} className="text-zinc-400 mr-2" />
          {categories.map((cat) => (
            <Link
              key={cat}
              href={cat === 'Semua' ? '/berita' : `/berita?kategori=${encodeURIComponent(cat)}`}
              className={`px-4 py-2 rounded-[6px] text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                activeKategori === cat
                  ? 'bg-primary text-white'
                  : 'bg-surface-alt text-muted hover:bg-zinc-200'
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* News Cards */}
        {beritaList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {beritaList.map((berita) => (
              <article
                key={berita.id}
                className="flex flex-col bg-white border border-hairline rounded-[6px] overflow-hidden transition-colors hover:bg-surface-alt"
              >
                {berita.gambar ? (
                  <div className="relative h-48 w-full">
                    <Image
                      src={berita.gambar}
                      alt={berita.judul}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-48 w-full bg-primary/5 flex items-center justify-center text-primary">
                    <Landmark size={48} className="opacity-30" />
                  </div>
                )}
                <div className="flex flex-col flex-1 p-6 gap-3">
                  <div className="flex items-center gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(berita.tanggal_publish).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={12} />
                      {berita.penulis}
                    </span>
                  </div>
                  <span className="inline-block self-start rounded-[4px] bg-primary/10 px-2 py-0.5 text-xxs font-bold uppercase tracking-wider text-primary">
                    {berita.kategori}
                  </span>
                  <h3 className="text-lg font-bold text-ink line-clamp-2 leading-snug">
                    {berita.judul}
                  </h3>
                  <p className="text-sm text-muted line-clamp-3 leading-relaxed mt-1">
                    {berita.isi}
                  </p>
                  <Link
                    href={`/berita/${berita.id}`}
                    className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-1 mt-auto pt-4 border-t border-hairline"
                  >
                    Baca Selengkapnya
                    <span className="text-xs">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-surface-alt rounded-[6px] border border-dashed border-hairline text-muted text-sm italic">
            Tidak ditemukan berita dengan kategori &quot;{activeKategori}&quot;.
          </div>
        )}
      </section>
    </div>
  )
}
