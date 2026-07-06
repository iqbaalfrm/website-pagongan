'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { 
  getSubmissionDetail, 
  markAsProcessing, 
  rejectPengajuan, 
  approvePengajuan 
} from '@/app/actions/admin'
import { 
  Calendar, 
  FileText, 
  ChevronRight, 
  X, 
  Loader2, 
  CheckCircle, 
  Search, 
  Phone, 
  User,
  AlertCircle,
  FileCheck,
  XCircle,
  ExternalLink
} from 'lucide-react'

export default function AdminPengajuanPage() {
  const [submissions, setSubmissions] = useState<any[]>([])
  const [filteredSubmissions, setFilteredSubmissions] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('Semua')

  // Slide-over states
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedDetail, setSelectedDetail] = useState<any | null>(null)
  const [signedDocs, setSignedDocs] = useState<{ name: string; url: string }[] | null>(null)
  const [isLoadingDetail, setIsLoadingDetail] = useState(false)
  const [isPanelOpen, setIsPanelOpen] = useState(false)

  // Form input states
  const [rejectReason, setRejectReason] = useState('')
  const [isActionSaving, setIsActionSaving] = useState(false)
  const [actionError, setActionError] = useState('')
  const [actionSuccess, setActionSuccess] = useState('')

  const supabase = createClient()

  useEffect(() => {
    fetchSubmissions()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [submissions, searchTerm, statusFilter])

  const fetchSubmissions = async () => {
    setIsLoading(true)
    const { data, error } = await supabase
      .from('pengajuan_surat')
      .select('id, kode_tiket, jenis_surat, nama, nik, status, tanggal_pengajuan')
      .order('tanggal_pengajuan', { ascending: false })
    
    setIsLoading(false)
    if (error) {
      console.error('Gagal mengambil data pengajuan:', error)
    } else if (data) {
      setSubmissions(data)
    }
  }

  const applyFilters = () => {
    let result = [...submissions]

    // Search filter
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase()
      result = result.filter(
        (p) =>
          p.kode_tiket.toLowerCase().includes(q) ||
          p.nama.toLowerCase().includes(q) ||
          p.nik.includes(q) ||
          p.jenis_surat.toLowerCase().includes(q)
      )
    }

    // Status filter
    if (statusFilter !== 'Semua') {
      result = result.filter((p) => p.status === statusFilter)
    }

    setFilteredSubmissions(result)
  }

  const handleRowClick = async (id: string) => {
    setSelectedId(id)
    setIsLoadingDetail(true)
    setIsPanelOpen(true)
    setSelectedDetail(null)
    setSignedDocs(null)
    setActionError('')
    setActionSuccess('')
    setRejectReason('')

    const res = await getSubmissionDetail(id)
    setIsLoadingDetail(false)
    if (res.success && res.data) {
      setSelectedDetail(res.data)
      setSignedDocs(res.signedDocs || [])
    } else {
      setActionError(res.message || 'Gagal memuat detail.')
    }
  }

  const handleMarkAsProcessing = async () => {
    if (!selectedId) return
    setIsActionSaving(true)
    setActionError('')
    setActionSuccess('')

    const res = await markAsProcessing(selectedId)
    setIsActionSaving(false)
    if (res.success) {
      setActionSuccess('Status pengajuan berhasil diperbarui menjadi Diproses.')
      // Refresh detail
      handleRowClick(selectedId)
      fetchSubmissions()
    } else {
      setActionError(res.message || 'Gagal memperbarui status.')
    }
  }

  const handleApprove = async () => {
    if (!selectedId) return
    setIsActionSaving(true)
    setActionError('')
    setActionSuccess('')

    const res = await approvePengajuan(selectedId)
    setIsActionSaving(false)
    if (res.success) {
      setActionSuccess('Pengajuan disetujui, surat PDF berhasil diterbitkan.')
      // Refresh detail
      handleRowClick(selectedId)
      fetchSubmissions()
    } else {
      setActionError(res.message || 'Gagal menyetujui pengajuan.')
    }
  }

  const handleReject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedId) return
    if (!rejectReason.trim()) {
      setActionError('Alasan penolakan wajib diisi.')
      return
    }
    setIsActionSaving(true)
    setActionError('')
    setActionSuccess('')

    const res = await rejectPengajuan(selectedId, rejectReason)
    setIsActionSaving(false)
    if (res.success) {
      setActionSuccess('Pengajuan berhasil ditolak.')
      setRejectReason('')
      // Refresh detail
      handleRowClick(selectedId)
      fetchSubmissions()
    } else {
      setActionError(res.message || 'Gagal menolak pengajuan.')
    }
  }

  return (
    <div className="flex flex-col gap-8 text-ink font-sans relative min-h-screen pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Kelola Pengajuan Surat Warga</h1>
        <p className="text-xs md:text-sm text-muted mt-1">
          Daftar pengajuan pelayanan administrasi surat keterangan mandiri oleh masyarakat Desa Pagongan.
        </p>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col gap-4 max-w-5xl bg-white p-4 border border-hairline rounded-[6px]">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-hairline pb-4">
          {['Semua', 'Diajukan', 'Diproses', 'Disetujui', 'Ditolak'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-[4px] text-xs font-mono font-bold uppercase tracking-wider transition-colors duration-100 ${
                statusFilter === tab
                  ? 'bg-primary text-white'
                  : 'bg-bg text-muted hover:text-ink hover:bg-surface-alt border border-hairline'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Cari kode tiket, NIK, nama, jenis surat..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white border border-hairline rounded-[6px] overflow-hidden max-w-5xl">
        {isLoading ? (
          <div className="flex items-center justify-center p-12 text-muted text-xs">
            <Loader2 className="animate-spin mr-2" size={16} />
            Memuat daftar pengajuan...
          </div>
        ) : filteredSubmissions.length > 0 ? (
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg font-mono font-bold text-muted uppercase tracking-wider border-b border-hairline">
                  <th className="px-6 py-4">Kode Tiket</th>
                  <th className="px-6 py-4">Tanggal Masuk</th>
                  <th className="px-6 py-4">Nama Pemohon</th>
                  <th className="px-6 py-4">NIK</th>
                  <th className="px-6 py-4">Jenis Surat</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredSubmissions.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => handleRowClick(p.id)}
                    className="hover:bg-surface-alt cursor-pointer snappy-transition"
                  >
                    <td className="px-6 py-4 font-mono font-bold text-primary tracking-wide text-xs uppercase">
                      {p.kode_tiket}
                    </td>
                    <td className="px-6 py-4 font-mono text-muted">
                      {new Date(p.tanggal_pengajuan).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 font-bold text-ink">{p.nama}</td>
                    <td className="px-6 py-4 font-mono text-muted">{p.nik}</td>
                    <td className="px-6 py-4 text-muted">{p.jenis_surat}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-[4px] font-bold text-[9px] uppercase tracking-wider ${
                        p.status === 'Disetujui'
                          ? 'bg-emerald-50 text-[#1B5E20] border border-emerald-100'
                          : p.status === 'Diproses'
                          ? 'bg-amber-50 text-amber-800 border border-amber-100'
                          : p.status === 'Ditolak'
                          ? 'bg-red-50 text-red-800 border border-red-100'
                          : 'bg-zinc-100 text-muted border border-zinc-200'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1 hover:bg-bg border border-hairline rounded-md text-muted hover:text-ink snappy-transition">
                        <ChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-muted italic text-xs">
            Tidak ada pendaftaran pengajuan surat ditemukan.
          </div>
        )}
      </div>

      {/* Slide-over Right Side Panel */}
      {isPanelOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Black backdrop overlay */}
          <div
            onClick={() => setIsPanelOpen(false)}
            className="absolute inset-0 bg-ink/20 backdrop-blur-xs"
          />

          {/* Slide panel */}
          <div className="relative w-full max-w-md bg-white border-l border-hairline h-full flex flex-col justify-between z-10 animate-in slide-in-from-right duration-200">
            {/* Panel Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-hairline bg-white">
              <div className="flex flex-col">
                <span className="font-mono text-xxs font-semibold text-muted uppercase tracking-wider">Kode Tiket</span>
                <span className="text-sm font-bold text-ink uppercase font-mono tracking-wide">
                  {selectedDetail ? selectedDetail.kode_tiket : 'Loading...'}
                </span>
              </div>
              <button
                onClick={() => setIsPanelOpen(false)}
                className="p-1.5 hover:bg-bg rounded-md text-muted hover:text-ink snappy-transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Panel Content (Scrollable) */}
            <div className="flex-grow p-6 overflow-y-auto flex flex-col gap-6 text-xs">
              {isLoadingDetail ? (
                <div className="flex items-center justify-center p-12 text-muted">
                  <Loader2 size={16} className="animate-spin mr-2" />
                  Memuat detail...
                </div>
              ) : selectedDetail ? (
                <div className="flex flex-col gap-6">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="font-bold text-xs uppercase tracking-wider">Jenis: {selectedDetail.jenis_surat}</span>
                    <span className={`px-2.5 py-0.5 rounded-[4px] font-bold text-[9px] uppercase tracking-wider ${
                      selectedDetail.status === 'Disetujui'
                        ? 'bg-emerald-50 text-[#1B5E20] border border-emerald-100'
                        : selectedDetail.status === 'Diproses'
                        ? 'bg-amber-50 text-amber-800 border border-amber-100'
                        : selectedDetail.status === 'Ditolak'
                        ? 'bg-red-50 text-red-800 border border-red-100'
                        : 'bg-zinc-100 text-muted border border-zinc-200'
                    }`}>
                      {selectedDetail.status}
                    </span>
                  </div>

                  {/* Feedback states */}
                  {actionSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-[4px] flex items-center gap-1.5">
                      <CheckCircle size={14} className="shrink-0" />
                      <span>{actionSuccess}</span>
                    </div>
                  )}

                  {actionError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-850 rounded-[4px] flex items-center gap-1.5">
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{actionError}</span>
                    </div>
                  )}

                  {/* Info Pemohon */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-bold text-ink uppercase tracking-wider border-b border-hairline pb-2">Informasi Pemohon</h3>
                    
                    <div className="grid grid-cols-2 gap-y-3.5 gap-x-4">
                      <div>
                        <span className="text-muted block mb-0.5">Nama Warga:</span>
                        <span className="font-bold text-ink">{selectedDetail.nama}</span>
                      </div>
                      <div>
                        <span className="text-muted block mb-0.5">WhatsApp Warga:</span>
                        <a href={`https://wa.me/${selectedDetail.no_hp}`} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-primary underline">
                          {selectedDetail.no_hp}
                        </a>
                      </div>
                      <div>
                        <span className="text-muted block mb-0.5">NIK (16 Digit):</span>
                        <span className="font-mono text-ink">{selectedDetail.nik}</span>
                      </div>
                      <div>
                        <span className="text-muted block mb-0.5">No. Kartu Keluarga:</span>
                        <span className="font-mono text-ink">{selectedDetail.no_kk}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted block mb-0.5">Alamat Pemohon:</span>
                        <span className="text-ink leading-relaxed font-medium">{selectedDetail.alamat}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted block mb-0.5">Keperluan Pengajuan:</span>
                        <span className="text-ink font-bold leading-relaxed">{selectedDetail.keperluan}</span>
                      </div>
                    </div>
                  </div>

                  {/* Dokumen Lampiran */}
                  <div className="flex flex-col gap-3">
                    <h3 className="font-bold text-ink uppercase tracking-wider border-b border-hairline pb-2">Berkas Pendukung</h3>
                    <div className="flex flex-col gap-2">
                      {signedDocs && signedDocs.length > 0 ? (
                        signedDocs.map((doc, idx) => (
                          <a
                            key={idx}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-[6px] border border-hairline bg-bg hover:bg-surface-alt snappy-transition"
                          >
                            <span className="font-bold text-primary truncate max-w-[200px]">
                              {doc.name.startsWith('KTP') ? 'Lampiran KTP' : doc.name.startsWith('KK') ? 'Lampiran KK' : doc.name}
                            </span>
                            <span className="text-[10px] text-muted flex items-center gap-0.5 underline">
                              Pratinjau <ExternalLink size={10} />
                            </span>
                          </a>
                        ))
                      ) : (
                        <span className="text-muted italic">Tidak ada lampiran berkas terunggah.</span>
                      )}
                    </div>
                  </div>

                  {/* Aksi & Tindakan */}
                  <div className="flex flex-col gap-4 border-t border-hairline pt-5 mt-2">
                    <h3 className="font-bold text-ink uppercase tracking-wider">Proses Berkas</h3>
                    
                    {/* Disetujui info */}
                    {selectedDetail.status === 'Disetujui' && selectedDetail.file_surat_url && (
                      <div className="p-3 bg-emerald-50 border border-emerald-250 text-emerald-800 rounded-[4px] flex flex-col gap-2">
                        <span className="font-bold">Surat Telah Diterbitkan & Ditandatangani Digital</span>
                        <button
                          onClick={async () => {
                            const { data: signedData } = await supabase.storage
                              .from('dokumen_pendukung')
                              .createSignedUrl(selectedDetail.file_surat_url, 300)
                            if (signedData?.signedUrl) {
                              window.open(signedData.signedUrl, '_blank')
                            }
                          }}
                          className="px-3 py-1.5 bg-primary text-white rounded-[4px] hover:bg-primary-ink font-bold text-xxs w-fit flex items-center gap-1"
                        >
                          <FileText size={12} />
                          Lihat Surat PDF Resmi
                        </button>
                      </div>
                    )}

                    {/* Ditolak info */}
                    {selectedDetail.status === 'Ditolak' && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-[4px] flex flex-col gap-1">
                        <span className="font-bold">Laporan Pengajuan Ditolak</span>
                        <span>Alasan: &ldquo;{selectedDetail.catatan_admin}&rdquo;</span>
                      </div>
                    )}

                    {/* Aksi jika status Belum Disetujui/Ditolak */}
                    {selectedDetail.status !== 'Disetujui' && selectedDetail.status !== 'Ditolak' && (
                      <div className="flex flex-col gap-4">
                        {/* Tombol Proses jika status 'Diajukan' */}
                        {selectedDetail.status === 'Diajukan' && (
                          <button
                            onClick={handleMarkAsProcessing}
                            disabled={isActionSaving}
                            className="w-full px-4 py-2.5 bg-primary hover:bg-primary-ink text-white font-bold text-xs rounded-[6px] snappy-transition flex items-center justify-center gap-1.5 disabled:opacity-50"
                          >
                            {isActionSaving && <Loader2 size={12} className="animate-spin" />}
                            Tandai Sedang Diproses
                          </button>
                        )}

                        {/* Tombol Setujui jika status 'Diproses' */}
                        {selectedDetail.status === 'Diproses' && (
                          <button
                            onClick={handleApprove}
                            disabled={isActionSaving}
                            className="w-full px-4 py-2.5 bg-[#E8B930] hover:bg-amber-500 text-[#101211] font-bold text-xs rounded-[6px] snappy-transition flex items-center justify-center gap-1.5 disabled:opacity-50"
                          >
                            {isActionSaving && <Loader2 size={12} className="animate-spin" />}
                            Setujui & Terbitkan Surat PDF
                          </button>
                        )}

                        {/* Form Tolak */}
                        <form onSubmit={handleReject} className="flex flex-col gap-2 mt-2 border-t border-hairline pt-4">
                          <label className="font-bold text-muted">Alasan Penolakan (Wajib jika menolak):</label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Lampiran KTP kabur, harap upload ulang"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            className="w-full px-3 py-2 border border-hairline bg-bg rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary text-xs"
                          />
                          <button
                            type="submit"
                            disabled={isActionSaving}
                            className="w-full px-4 py-2 border border-red-200 bg-red-50 hover:bg-red-100 text-danger font-bold text-xs rounded-[6px] snappy-transition flex items-center justify-center gap-1 mt-1 disabled:opacity-50"
                          >
                            {isActionSaving && <Loader2 size={12} className="animate-spin" />}
                            Tolak Berkas Pengajuan
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted italic text-xs">
                  Gagal mengambil detail pengajuan.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
