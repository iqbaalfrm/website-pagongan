import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/server'
import AdminProcessForm from '@/components/AdminProcessForm'
import { ArrowLeft, User, FileText, Calendar, Building, Landmark, Image as ImageIcon } from 'lucide-react'

export const revalidate = 0 // Disable cache to show live updates

interface Props {
  params: Promise<{ id: string }>
}

export default async function AdminDetailPengajuanPage({ params }: Props) {
  const resolvedParams = await params
  const id = resolvedParams.id

  let p: any = null
  let signedDocs: { name: string; url: string }[] = []

  try {
    const supabaseAdmin = await createAdminClient()
    
    // Fetch data pengajuan
    const { data } = await supabaseAdmin
      .from('pengajuan_surat')
      .select('*')
      .eq('id', id)
      .single()
    
    if (data) {
      p = data

      // Generate signed URLs untuk dokumen pendukung (KTP/KK)
      if (p.dokumen_pendukung && p.dokumen_pendukung.length > 0) {
        signedDocs = await Promise.all(
          p.dokumen_pendukung.map(async (path: string) => {
            const { data: signedData } = await supabaseAdmin.storage
              .from('dokumen_pendukung')
              .createSignedUrl(path, 900) // Valid selama 15 menit
            
            return {
              name: path.split('/').pop() || 'Dokumen',
              url: signedData?.signedUrl || '#'
            }
          })
        )
      }
    }
  } catch (error) {
    console.error('Gagal memuat detail pengajuan admin:', error)
  }

  if (!p) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-8 max-w-4xl">
      {/* Back Button */}
      <Link
        href="/admin/pengajuan"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline self-start transition-colors"
      >
        <ArrowLeft size={16} />
        Kembali ke Daftar Pengajuan
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-6">
        <div>
          <span className="text-xs font-bold font-mono text-muted uppercase tracking-widest block">
            DETAIL KODE TIKET: {p.kode_tiket}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mt-1">
            Pengajuan {p.jenis_surat}
          </h1>
        </div>
        <span
          className={`inline-block self-start rounded-[4px] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${
            p.status.toLowerCase() === 'diajukan'
              ? 'bg-zinc-100 text-muted border border-hairline'
              : p.status.toLowerCase() === 'diproses'
              ? 'bg-amber-50 text-amber-850 border border-amber-100'
              : p.status.toLowerCase() === 'disetujui'
              ? 'bg-emerald-50 text-primary border border-primary/20'
              : 'bg-red-50 text-danger border border-danger/20'
          }`}
        >
          {p.status}
        </span>
      </div>

      {/* Grid Info */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Info Pemohon */}
        <div className="md:col-span-8 flex flex-col gap-6">
          <div className="bg-white border border-hairline rounded-[6px] p-6 flex flex-col gap-6">
            <h2 className="text-base font-bold text-ink flex items-center gap-2 border-b border-hairline pb-3">
              <User size={18} className="text-primary" />
              Informasi Pemohon (Warga)
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-muted text-xs font-semibold">Nama Lengkap</span>
                <span className="font-bold text-ink">{p.nama}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-muted text-xs font-semibold">Tanggal Masuk</span>
                <span className="font-semibold text-ink flex items-center gap-1.5">
                  <Calendar size={14} className="text-muted" />
                  {new Date(p.tanggal_pengajuan).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })} WIB
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-muted text-xs font-semibold">NIK (No. Kependudukan)</span>
                <span className="font-mono text-ink">{p.nik}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-muted text-xs font-semibold">Nomor Kartu Keluarga</span>
                <span className="font-mono text-ink">{p.no_kk}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-muted text-xs font-semibold">Nomor WhatsApp Warga</span>
                <a href={`https://wa.me/${p.no_hp.replace(/^0/, '62')}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline transition-colors">
                  {p.no_hp}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-muted text-xs font-semibold">Surel (Email)</span>
                <span className="font-semibold text-ink">{p.email || '-'}</span>
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-muted text-xs font-semibold">Alamat Lengkap</span>
                <span className="text-ink leading-relaxed font-medium">{p.alamat}</span>
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2 border-t border-hairline pt-4">
                <span className="text-muted text-xs font-semibold">Keperluan/Alasan Pengisian</span>
                <span className="text-ink leading-relaxed font-bold">{p.keperluan}</span>
              </div>
            </div>
          </div>

          {/* Action Box */}
          <div className="bg-white border border-hairline rounded-[6px] p-6 flex flex-col gap-4">
            <h2 className="text-base font-bold text-ink border-b border-hairline pb-3">
              Tindakan Petugas Layanan
            </h2>
            <AdminProcessForm 
              id={p.id} 
              status={p.status} 
              catatanAdmin={p.catatan_admin} 
              fileSuratUrl={p.file_surat_url} 
            />
          </div>
        </div>

        {/* Dokumen Pendukung */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="bg-white border border-hairline rounded-[6px] p-6 flex flex-col gap-4">
            <h2 className="text-base font-bold text-ink flex items-center gap-2 border-b border-hairline pb-3">
              <ImageIcon size={18} className="text-primary" />
              Dokumen KTP/KK
            </h2>
            
            <div className="flex flex-col gap-3">
              {signedDocs.length > 0 ? (
                signedDocs.map((doc, idx) => (
                  <a
                    key={idx}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-[6px] border border-hairline hover:bg-surface-alt text-sm font-semibold transition-colors group"
                  >
                    <FileText size={20} className="text-primary shrink-0" />
                    <div className="min-w-0 flex-1">
                      <span className="block truncate text-ink">
                        {doc.name.startsWith('KTP') ? 'Foto KTP' : doc.name.startsWith('KK') ? 'Foto KK' : doc.name}
                      </span>
                      <span className="block text-xxs text-muted mt-0.5">Klik untuk pratinjau</span>
                    </div>
                  </a>
                ))
              ) : (
                <span className="text-xs text-muted italic">Tidak ada lampiran dokumen.</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
