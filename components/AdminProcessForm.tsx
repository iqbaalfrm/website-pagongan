'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { markAsProcessing, rejectPengajuan, approvePengajuan } from '@/app/actions/admin'
import { Check, X, RefreshCw, AlertCircle, FileEdit } from 'lucide-react'

interface AdminProcessFormProps {
  id: string
  status: string
  catatanAdmin?: string
  fileSuratUrl?: string
}

export default function AdminProcessForm({ id, status, catatanAdmin, fileSuratUrl }: AdminProcessFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showRejectForm, setShowRejectForm] = useState(false)
  const [alasanTolak, setAlasanTolak] = useState('')
  const router = useRouter()

  const currentStatus = status.toLowerCase()

  const handleProcess = async () => {
    setIsLoading(true)
    setErrorMsg('')
    try {
      const res = await markAsProcessing(id)
      if (res.success) {
        router.refresh()
      } else {
        setErrorMsg(res.message)
      }
    } catch (err) {
      setErrorMsg('Gagal memproses aksi.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleApprove = async () => {
    const confirmApprove = window.confirm('Apakah Anda yakin ingin menyetujui pengajuan ini? Surat PDF resmi akan diterbitkan otomatis.')
    if (!confirmApprove) return

    setIsLoading(true)
    setErrorMsg('')
    try {
      const res = await approvePengajuan(id)
      if (res.success) {
        router.refresh()
      } else {
        setErrorMsg(res.message)
      }
    } catch (err) {
      setErrorMsg('Gagal menyetujui pengajuan.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!alasanTolak.trim()) return

    setIsLoading(true)
    setErrorMsg('')
    try {
      const res = await rejectPengajuan(id, alasanTolak)
      if (res.success) {
        setShowRejectForm(false)
        router.refresh()
      } else {
        setErrorMsg(res.message)
      }
    } catch (err) {
      setErrorMsg('Gagal menolak pengajuan.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {errorMsg && (
        <div className="p-4 bg-red-50 border border-danger/25 text-danger rounded-[6px] text-xs flex items-center gap-2">
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tampilkan aksi berdasarkan status saat ini */}
      <div className="flex flex-wrap gap-3">
        {/* Tombol Tandai Diproses */}
        {currentStatus === 'diajukan' && (
          <button
            onClick={handleProcess}
            disabled={isLoading}
            className="px-5 py-3 rounded-[6px] bg-[#101211] hover:bg-black text-white text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1.5"
          >
            {isLoading ? (
              <RefreshCw className="animate-spin" size={14} />
            ) : (
              <RefreshCw size={14} />
            )}
            Tandai Sedang Diproses
          </button>
        )}

        {/* Tombol Setujui (Tampil jika Diajukan/Diproses) */}
        {(currentStatus === 'diajukan' || currentStatus === 'diproses') && (
          <>
            <button
              onClick={handleApprove}
              disabled={isLoading}
              className="px-5 py-3 rounded-[6px] bg-accent hover:bg-amber-500 text-ink text-xs font-semibold transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              {isLoading ? (
                <RefreshCw className="animate-spin" size={14} />
              ) : (
                <Check size={14} />
              )}
              Setujui & Terbitkan Surat
            </button>

            <button
              onClick={() => setShowRejectForm(!showRejectForm)}
              disabled={isLoading}
              className="px-5 py-3 rounded-[6px] border border-red-200 bg-red-55 hover:bg-red-100 text-danger text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              <X size={14} />
              Tolak Pengajuan
            </button>
          </>
        )}

        {/* Tampilkan info jika sudah disetujui / ditolak */}
        {currentStatus === 'disetujui' && (
          <div className="w-full p-4 bg-primary/10 border border-primary/20 rounded-[6px] text-xs font-semibold text-primary">
            ✓ Surat ini telah disetujui dan berhasil diterbitkan.
          </div>
        )}

        {currentStatus === 'ditolak' && (
          <div className="w-full p-4 bg-red-50 border border-danger/20 rounded-[6px] text-xs font-semibold text-danger">
            ✕ Pengajuan ini telah ditolak.
            {catatanAdmin && (
              <span className="block font-medium text-muted mt-1 italic">
                Alasan: &ldquo;{catatanAdmin}&rdquo;
              </span>
            )}
          </div>
        )}
      </div>

      {/* Form Penolakan */}
      {showRejectForm && (
        <form onSubmit={handleReject} className="bg-surface-alt p-5 rounded-[6px] border border-hairline flex flex-col gap-3 mt-2">
          <label className="text-xs font-bold text-ink">
            Alasan Penolakan <span className="text-danger">*</span>
          </label>
          <textarea
            required
            rows={2}
            placeholder="Jelaskan alasan penolakan berkas atau ketidaksesuaian data kependudukan..."
            value={alasanTolak}
            onChange={(e) => setAlasanTolak(e.target.value)}
            className="w-full px-3 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none resize-none text-ink"
          />
          <div className="flex gap-2 justify-end mt-1 text-xs">
            <button
              type="button"
              onClick={() => setShowRejectForm(false)}
              className="px-4 py-2 border border-hairline rounded-[6px] font-semibold hover:bg-bg transition-all text-muted hover:text-ink"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading || !alasanTolak.trim()}
              className="px-4 py-2 bg-danger hover:bg-red-600 text-white rounded-[6px] font-bold transition-all disabled:opacity-50"
            >
              Kirim Tolak
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
