'use client'

import { useState, useEffect, use } from 'react'
import { lookupStatus, getDownloadUrl } from '@/app/actions/status'
import { Search, Calendar, FileCheck, AlertCircle, FileText, Download, Loader2, ArrowRight } from 'lucide-react'

interface CekStatusFormProps {
  initialCode?: string
}

export default function CekStatusForm({ initialCode }: CekStatusFormProps) {
  const [kodeTiket, setKodeTiket] = useState(initialCode || '')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [result, setResult] = useState<any>(null)
  
  // State download
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState('')

  const handleSearch = async (codeToSearch: string) => {
    if (!codeToSearch.trim()) return

    setIsLoading(true)
    setErrorMsg('')
    setResult(null)
    setDownloadError('')

    try {
      const res = await lookupStatus(codeToSearch)
      if (res.success && res.data) {
        setResult(res.data)
      } else {
        setErrorMsg(res.message || 'Data tidak ditemukan.')
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Gagal terhubung ke server.')
    } finally {
      setIsLoading(false)
    }
  }

  // Pre-fetch jika initialCode di-pass via query URL
  useEffect(() => {
    if (initialCode) {
      handleSearch(initialCode)
    }
  }, [initialCode])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch(kodeTiket)
  }

  const handleDownload = async (filePath: string) => {
    setIsDownloading(true)
    setDownloadError('')
    try {
      const res = await getDownloadUrl(filePath)
      if (res.success && res.url) {
        window.open(res.url, '_blank')
      } else {
        setDownloadError(res.message || 'Gagal mengunduh surat.')
      }
    } catch (err) {
      console.error(err)
      setDownloadError('Terjadi kesalahan koneksi.')
    } finally {
      setIsDownloading(false)
    }
  }

  // Format Status Badge
  const renderStatusBadge = (status: string) => {
    const uppercaseStatus = status.toLowerCase()
    if (uppercaseStatus === 'diajukan') {
      return (
        <span className="inline-flex items-center gap-1 rounded-[4px] bg-surface-alt px-2.5 py-0.5 text-[10px] font-bold text-muted border border-hairline uppercase tracking-wider">
          Diajukan
        </span>
      )
    }
    if (uppercaseStatus === 'diproses') {
      return (
        <span className="inline-flex items-center gap-1 rounded-[4px] bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-250 uppercase tracking-wider">
          Diproses
        </span>
      )
    }
    if (uppercaseStatus === 'disetujui') {
      return (
        <span className="inline-flex items-center gap-1 rounded-[4px] bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary border border-primary/20 uppercase tracking-wider">
          Disetujui
        </span>
      )
    }
    if (uppercaseStatus === 'ditolak') {
      return (
        <span className="inline-flex items-center gap-1 rounded-[4px] bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-danger border border-danger/20 uppercase tracking-wider">
          Ditolak
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-[4px] bg-surface-alt px-2.5 py-0.5 text-[10px] font-bold text-ink uppercase tracking-wider">
        {status}
      </span>
    )
  }

  return (
    <div className="flex flex-col gap-8 max-w-2xl mx-auto w-full">
      {/* Search Input Box */}
      <div className="bg-white border border-hairline rounded-[6px] p-6 md:p-8">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <label className="text-sm font-bold text-ink">
            Masukkan Kode Tiket Layanan Anda
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                required
                placeholder="Contoh: PGN-2026-7X3K"
                value={kodeTiket}
                onChange={(e) => setKodeTiket(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-[6px] border border-hairline bg-white text-ink font-mono tracking-wider focus:outline-none"
              />
              <Search className="absolute left-4 top-4 text-muted" size={18} />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3.5 bg-accent hover:bg-amber-500 text-ink rounded-[6px] font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  Mencari...
                </>
              ) : (
                <>Cari Status</>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="p-5 bg-red-50 border border-danger/20 text-danger rounded-[6px] text-sm flex items-start gap-2.5">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Lookup Result Panel */}
      {result && (
        <div className="bg-white border border-hairline rounded-[6px] p-6 md:p-8 flex flex-col gap-6">
          <h2 className="text-lg font-bold text-ink flex items-center gap-2 border-b border-hairline pb-4">
            <FileCheck className="text-primary" />
            Detail Pengajuan Surat Anda
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-muted text-xs">Kode Tiket</span>
              <span className="font-mono font-bold text-ink tracking-wider">{result.kode_tiket}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-muted text-xs">Tanggal Pengajuan</span>
              <span className="font-semibold text-ink flex items-center gap-1">
                <Calendar size={14} className="text-muted" />
                {new Date(result.tanggal_pengajuan).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-muted text-xs">Jenis Surat</span>
              <span className="font-semibold text-ink">{result.jenis_surat}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-muted text-xs">Nama Lengkap Pemohon</span>
              <span className="font-semibold text-ink">{result.nama}</span>
            </div>
            <div className="flex flex-col gap-2 md:col-span-2 border-t border-hairline pt-4">
              <span className="text-muted text-xs">Status Pelayanan</span>
              <div className="w-fit">{renderStatusBadge(result.status)}</div>
            </div>
          </div>

          {/* Catatan Admin (Jika ditolak) */}
          {result.status.toLowerCase() === 'ditolak' && result.catatan_admin && (
            <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-650 dark:text-red-400 rounded-xl text-xs flex flex-col gap-1.5">
              <span className="font-bold uppercase tracking-wider">Alasan Penolakan dari Admin:</span>
              <p className="leading-relaxed font-medium">{result.catatan_admin}</p>
            </div>
          )}

          {/* Download Button (Jika disetujui & ada surat) */}
          {result.status.toLowerCase() === 'disetujui' && result.file_surat_url && (
            <div className="border-t border-hairline pt-6 flex flex-col gap-3">
              <div className="flex items-start gap-2 text-xs text-primary font-medium">
                <FileText size={16} className="shrink-0 mt-0.5" />
                <span>Surat Anda telah ditandatangani dan diterbitkan secara digital beserta QR Code verifikasi keaslian.</span>
              </div>

              <button
                onClick={() => handleDownload(result.file_surat_url)}
                disabled={isDownloading}
                className="w-full py-3.5 bg-accent hover:bg-amber-500 text-ink rounded-[6px] text-sm font-semibold active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    Menyiapkan Berkas PDF...
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    Unduh Surat PDF Sekarang
                  </>
                )}
              </button>

              {downloadError && (
                <span className="text-xs text-danger font-semibold text-center mt-1">
                  {downloadError}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
