import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { Landmark, Calendar, Camera } from 'lucide-react'

export const revalidate = 0 // Disable cache to show live updates

export default async function GaleriPage() {
  let galeriList: any[] = []

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('galeri')
      .select('*')
      .order('tanggal_upload', { ascending: false })
    if (data) galeriList = data
  } catch (error) {
    console.error('Gagal mengambil data galeri:', error)
  }

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Galeri Kegiatan Desa</h1>
          <p className="text-sm md:text-base text-emerald-200 max-w-xl mx-auto">
            Dokumentasi visual berbagai kegiatan masyarakat, pembangunan infrastruktur, dan adat kebudayaan di Desa Pagongan.
          </p>
        </div>
      </section>

      {/* Main Catalog */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {galeriList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galeriList.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col bg-white border border-hairline rounded-[6px] overflow-hidden transition-colors hover:bg-surface-alt"
              >
                {/* Image Container with Hover zoom */}
                <div className="relative h-64 w-full overflow-hidden bg-zinc-55">
                  {item.file_media.startsWith('http') ? (
                    <Image
                      src={item.file_media}
                      alt={item.judul}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-primary">
                      <Camera size={40} className="opacity-30" />
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <Calendar size={12} />
                    {new Date(item.tanggal_upload).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                  <h3 className="font-bold text-ink transition-colors">
                    {item.judul}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-surface-alt rounded-[6px] border border-dashed border-hairline text-muted text-sm italic">
            Belum ada dokumentasi foto yang diunggah.
          </div>
        )}
      </section>
    </div>
  )
}
