import { createClient } from '@/lib/supabase/server'
import { FileText, Download } from 'lucide-react'

export const revalidate = 0

export default async function PpidPage() {
  let documents: any[] = []

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('dokumen_ppid')
      .select('*')
      .order('tanggal_upload', { ascending: false })
    if (data) documents = data
  } catch (error) {
    console.error('Gagal mengambil data PPID:', error)
  }

  // Fallback documents
  const fallbackDocs = [
    { id: '1', judul: 'Rencana Kerja Pemerintah Desa (RKPDes) 2026', file_url: '#', kategori: 'Rencana Kerja', tanggal_upload: '2026-01-10T00:00:00.000Z' },
    { id: '2', judul: 'Laporan Realisasi APBDesa Semester I 2026', file_url: '#', kategori: 'Keuangan', tanggal_upload: '2026-07-01T00:00:00.000Z' },
    { id: '3', judul: 'Peraturan Desa No. 3 Tentang Ketertiban Lingkungan', file_url: '#', kategori: 'Regulasi', tanggal_upload: '2026-03-15T00:00:00.000Z' }
  ]
  const displayDocs = documents.length > 0 ? documents : fallbackDocs

  // Group by category
  const categories = Array.from(new Set(displayDocs.map(d => d.kategori)))

  return (
    <div className="w-full px-4 md:px-16 mx-auto max-w-7xl pt-24 pb-28 flex flex-col gap-12 text-ink font-sans">
      {/* Header */}
      <div className="flex flex-col gap-3 max-w-xl">
        <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
          Keterbukaan Informasi Publik
        </span>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Pejabat Pengelola Informasi & Dokumentasi (PPID)
        </h1>
        <p className="text-sm md:text-base text-muted leading-relaxed">
          Unduh dokumen administrasi, regulasi desa, serta rencana kerja resmi Pemerintah Desa Pagongan secara terbuka dan cuma-cuma.
        </p>
      </div>

      {/* Categories & Docs List */}
      <div className="flex flex-col gap-10">
        {categories.map((category) => {
          const categoryDocs = displayDocs.filter(d => d.kategori === category)
          return (
            <div key={category} className="flex flex-col gap-4">
              <h2 className="text-sm font-semibold font-mono text-primary border-b border-hairline pb-2 uppercase tracking-wide">
                {category}
              </h2>
              
              <div className="flex flex-col bg-white border border-hairline rounded-[6px] divide-y divide-hairline">
                {categoryDocs.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 md:p-6 hover:bg-surface-alt snappy-transition">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <FileText size={16} />
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="font-bold text-xs md:text-sm text-ink line-clamp-1">
                          {doc.judul}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          Diupload: {new Date(doc.tanggal_upload).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>

                    <a
                      href={doc.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-primary hover:bg-primary-ink text-white font-bold text-xxs tracking-wide rounded-[4px] snappy-transition flex items-center gap-1 shrink-0 ml-4"
                    >
                      <Download size={12} />
                      Unduh
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
