import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Calendar, User, ArrowLeft, Tag, Landmark } from 'lucide-react'

export const revalidate = 0 // Disable cache to show live updates

interface Props {
  params: Promise<{ id: string }>
}

export default async function DetailBeritaPage({ params }: Props) {
  const resolvedParams = await params
  const id = resolvedParams.id

  let berita: any = null

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('berita')
      .select('*')
      .eq('id', id)
      .single()
    if (data) berita = data
  } catch (error) {
    console.error('Gagal mengambil detail berita:', error)
  }

  if (!berita) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      {/* Back Button */}
      <Link
        href="/berita"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline self-start transition-colors"
      >
        <ArrowLeft size={16} />
        Kembali ke Berita
      </Link>

      {/* Article Header */}
      <header className="flex flex-col gap-4 border-b border-hairline pb-6">
        <span className="inline-block self-start rounded-[4px] bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          {berita.kategori}
        </span>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-tight">
          {berita.judul}
        </h1>
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted mt-2">
          <span className="flex items-center gap-1.5">
            <Calendar size={16} className="text-muted" />
            {new Date(berita.tanggal_publish).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <User size={16} className="text-muted" />
            Ditulis oleh {berita.penulis}
          </span>
        </div>
      </header>

      {/* Featured Image */}
      {berita.gambar ? (
        <div className="relative h-[250px] md:h-[450px] w-full rounded-[6px] border border-hairline overflow-hidden">
          <Image
            src={berita.gambar}
            alt={berita.judul}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="h-[200px] w-full bg-primary/5 rounded-[6px] border border-hairline flex items-center justify-center text-primary">
          <Landmark size={64} className="opacity-20" />
        </div>
      )}

      {/* Article Content */}
      <article className="prose prose-emerald dark:prose-invert text-base md:text-lg leading-relaxed text-zinc-650 dark:text-zinc-350 text-justify flex flex-col gap-6 whitespace-pre-line">
        {berita.isi}
      </article>
    </div>
  )
}
