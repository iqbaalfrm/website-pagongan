import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ShieldCheck, ShieldAlert, Landmark, Calendar, FileText, ArrowRight } from 'lucide-react'

export const revalidate = 0 // Disable cache to show live updates

interface Props {
  params: Promise<{ id: string }>
}

// Helper untuk menyensor NIK demi keamanan data pribadi kependudukan
function maskNik(nik: string): string {
  if (!nik || nik.length < 8) return '****************'
  return `${nik.substring(0, 4)}********${nik.substring(12)}`
}

export default async function VerifikasiSuratPage({ params }: Props) {
  const resolvedParams = await params
  const id = resolvedParams.id

  let pengajuan: any = null

  try {
    // Gunakan Supabase Client
    const supabase = await createClient()
    const { data } = await supabase
      .from('pengajuan_surat')
      .select('id, kode_tiket, jenis_surat, nama, nik, status, tanggal_diproses, tanggal_pengajuan')
      .eq('id', id)
      .single()
    if (data) pengajuan = data
  } catch (error) {
    console.error('Gagal memverifikasi surat:', error)
  }

  const isValid = pengajuan && pengajuan.status.toLowerCase() === 'disetujui'

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white border border-hairline rounded-[6px] overflow-hidden">
        
        {/* Header Pemerintahan */}
        <div className="bg-primary p-6 text-center text-white flex flex-col items-center gap-2 border-b border-hairline">
          <Landmark size={32} className="text-accent" />
          <div>
            <h1 className="font-bold text-sm tracking-widest uppercase">Pemerintah Kabupaten Tegal</h1>
            <h2 className="font-bold text-xs tracking-wider uppercase text-accent">Kecamatan Talang · Desa Pagongan</h2>
          </div>
        </div>

        {/* Verification Status */}
        <div className="p-8 flex flex-col items-center text-center gap-6">
          {isValid ? (
            <>
              {/* Authentic State */}
              <div className="h-16 w-16 rounded-[4px] bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck size={40} />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  HASIL VERIFIKASI DIGITAL
                </span>
                <h3 className="text-xl font-bold tracking-tight text-primary">
                  DOKUMEN ASLI & TERDAFTAR
                </h3>
                <p className="text-xs text-muted max-w-xs mx-auto">
                  Surat keterangan ini diterbitkan secara resmi melalui Sistem Informasi Desa Pagongan dan sah secara hukum.
                </p>
              </div>

              {/* Document Details Table */}
              <div className="w-full border border-hairline rounded-[6px] overflow-hidden text-sm text-left mt-2">
                <div className="grid grid-cols-3 border-b border-hairline p-3 bg-surface-alt">
                  <span className="text-muted text-xs font-semibold col-span-1">Jenis Surat</span>
                  <span className="font-semibold text-ink col-span-2">{pengajuan.jenis_surat}</span>
                </div>
                <div className="grid grid-cols-3 border-b border-hairline p-3">
                  <span className="text-muted text-xs font-semibold col-span-1">Nama Pemilik</span>
                  <span className="font-semibold text-ink col-span-2">{pengajuan.nama}</span>
                </div>
                <div className="grid grid-cols-3 border-b border-hairline p-3 bg-surface-alt">
                  <span className="text-muted text-xs font-semibold col-span-1">NIK Pemilik</span>
                  <span className="font-semibold font-mono text-ink col-span-2">
                    {maskNik(pengajuan.nik)}
                  </span>
                </div>
                <div className="grid grid-cols-3 p-3">
                  <span className="text-muted text-xs font-semibold col-span-1">Tanggal Terbit</span>
                  <span className="font-semibold text-ink col-span-2 flex items-center gap-1">
                    <Calendar size={14} className="text-muted" />
                    {new Date(pengajuan.tanggal_diproses || pengajuan.tanggal_pengajuan).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Invalid State */}
              <div className="h-16 w-16 rounded-[4px] bg-red-50 flex items-center justify-center text-danger">
                <ShieldAlert size={40} />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-danger">
                  HASIL VERIFIKASI DIGITAL
                </span>
                <h3 className="text-xl font-bold tracking-tight text-danger">
                  DOKUMEN TIDAK VALID
                </h3>
                <p className="text-xs text-muted max-w-xs mx-auto">
                  Sistem tidak menemukan dokumen yang terdaftar dengan ID ini, atau dokumen tersebut telah dibatalkan/ditolak.
                </p>
              </div>
            </>
          )}

          <hr className="w-full border-hairline" />

          {/* Back to Website */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline transition-colors"
          >
            Buka Portal Utama Desa Pagongan
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
