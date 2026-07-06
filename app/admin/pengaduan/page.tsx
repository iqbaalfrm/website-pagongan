'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { AlertTriangle, ChevronRight, X, Loader2, CheckCircle, Search, Mail, Phone, Calendar } from 'lucide-react'

export default function AdminPengaduanPage() {
  const [complaints, setComplaints] = useState<any[]>([])
  const [filteredComplaints, setFilteredComplaints] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Filter/Search states
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('Semua')

  // Slide-over states
  const [selectedItem, setSelectedItem] = useState<any | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [adminNote, setAdminNote] = useState('')
  const [currentStatus, setCurrentStatus] = useState('Diajukan')
  const [isSaving, setIsSaving] = useState(false)

  // Feedback states
  const [successMsg, setSuccessMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const supabase = createClient()

  useEffect(() => {
    fetchComplaints()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [complaints, searchTerm, statusFilter])

  const fetchComplaints = async () => {
    setIsLoading(true)
    const { data, error } = await supabase
      .from('pengaduan')
      .select('*')
      .order('tanggal', { ascending: false })
    setIsLoading(false)
    if (error) {
      console.error('Error fetch pengaduan:', error)
    } else if (data) {
      setComplaints(data)
    }
  }

  const applyFilters = () => {
    let result = [...complaints]

    // Search filter
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase()
      result = result.filter(
        (c) =>
          c.kode_tiket.toLowerCase().includes(q) ||
          c.nama.toLowerCase().includes(q) ||
          c.isi_pengaduan.toLowerCase().includes(q)
      )
    }

    // Status filter
    if (statusFilter !== 'Semua') {
      result = result.filter((c) => c.status === statusFilter)
    }

    setFilteredComplaints(result)
  }

  const handleRowClick = (item: any) => {
    setSelectedItem(item)
    setAdminNote(item.catatan_admin || '')
    setCurrentStatus(item.status)
    setIsPanelOpen(true)
  }

  const handleUpdateComplaint = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedItem) return
    setIsSaving(true)
    setErrorMsg('')
    setSuccessMsg('')

    const { error } = await supabase
      .from('pengaduan')
      .update({
        status: currentStatus,
        catatan_admin: adminNote.trim() || null
      })
      .eq('id', selectedItem.id)

    setIsSaving(false)
    if (error) {
      setErrorMsg('Gagal memperbarui status pengaduan.')
    } else {
      setSuccessMsg(`Status pengaduan ${selectedItem.kode_tiket} berhasil diperbarui.`)
      setIsPanelOpen(false)
      fetchComplaints()
    }
  }

  return (
    <div className="flex flex-col gap-8 text-ink font-sans relative min-h-screen pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Kelola Pengaduan Warga</h1>
        <p className="text-xs md:text-sm text-muted mt-1">Daftar aduan, keluhan, dan aspirasi sarana publik dari warga Desa Pagongan.</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-[6px] flex items-center gap-2 max-w-5xl">
          <CheckCircle size={14} className="shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center max-w-5xl bg-white p-4 border border-hairline rounded-[6px]">
        {/* Search */}
        <div className="relative flex-grow max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Cari kode tiket, nama, atau isi laporan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 items-center text-xs">
          <span className="text-muted shrink-0">Filter Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2 py-1.5 border border-hairline rounded-[6px] bg-bg focus:ring-1 focus:ring-primary"
          >
            <option value="Semua">Semua Status</option>
            <option value="Diajukan">Diajukan</option>
            <option value="Diproses">Diproses</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
      </div>

      {/* Table grid */}
      <div className="bg-white border border-hairline rounded-[6px] overflow-hidden max-w-5xl">
        {isLoading ? (
          <div className="flex items-center justify-center p-12 text-muted text-xs">
            <Loader2 className="animate-spin mr-2" size={16} />
            Memuat pengaduan warga...
          </div>
        ) : filteredComplaints.length > 0 ? (
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg font-mono font-bold text-muted uppercase tracking-wider border-b border-hairline">
                  <th className="px-6 py-4">Kode Tiket</th>
                  <th className="px-6 py-4">Nama Pengadu</th>
                  <th className="px-6 py-4">Laporan Laporan</th>
                  <th className="px-6 py-4">Tanggal Masuk</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredComplaints.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleRowClick(item)}
                    className="hover:bg-surface-alt cursor-pointer snappy-transition"
                  >
                    <td className="px-6 py-4 font-mono font-bold text-primary tracking-wide text-xs uppercase">
                      {item.kode_tiket}
                    </td>
                    <td className="px-6 py-4 font-bold text-ink">{item.nama}</td>
                    <td className="px-6 py-4 max-w-xs truncate text-muted" title={item.isi_pengaduan}>
                      {item.isi_pengaduan}
                    </td>
                    <td className="px-6 py-4 font-mono text-muted">
                      {new Date(item.tanggal).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-[4px] font-bold text-[9px] uppercase tracking-wider ${
                        item.status === 'Selesai'
                          ? 'bg-emerald-50 text-[#1B5E20] border border-emerald-100'
                          : item.status === 'Diproses'
                          ? 'bg-amber-50 text-amber-800 border border-amber-100'
                          : 'bg-zinc-100 text-muted border border-zinc-200'
                      }`}>
                        {item.status}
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
            Tidak ada laporan pengaduan ditemukan.
          </div>
        )}
      </div>

      {/* Slide-over Right Side Panel (Minimalist, Hairline border, Geist typography) */}
      {isPanelOpen && selectedItem && (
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
                <span className="font-mono text-xxs font-semibold text-muted uppercase tracking-wider">Tiket Pengaduan</span>
                <span className="text-sm font-bold text-ink uppercase font-mono tracking-wide">{selectedItem.kode_tiket}</span>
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
              {/* Laporan metadata card */}
              <div className="bg-bg border border-hairline rounded-[6px] p-4 flex flex-col gap-3 font-sans">
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-primary shrink-0" />
                  <a href={`https://wa.me/${selectedItem.no_hp}`} target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-primary font-mono text-xs">
                    {selectedItem.no_hp}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <Calendar size={14} className="shrink-0" />
                  <span className="font-mono">
                    {new Date(selectedItem.tanggal).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>

              {/* Laporan isi */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-ink text-xs uppercase tracking-wider">Isi Laporan Pengadu:</label>
                <p className="p-4 bg-bg border border-hairline rounded-[6px] text-ink leading-relaxed whitespace-pre-wrap max-h-56 overflow-y-auto">
                  {selectedItem.isi_pengaduan}
                </p>
              </div>

              {/* Form Action respon */}
              <form onSubmit={handleUpdateComplaint} className="flex flex-col gap-4 border-t border-hairline pt-5 mt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-ink text-xs uppercase tracking-wider">Status Respon:</label>
                  <select
                    value={currentStatus}
                    onChange={(e) => setCurrentStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg text-xs"
                  >
                    <option value="Diajukan">Diajukan</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-ink text-xs uppercase tracking-wider">Respon Perangkat Desa:</label>
                  <textarea
                    rows={4}
                    placeholder="Tulis tanggapan atau status respon tindak lanjut aduan..."
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg text-xs resize-none"
                  />
                </div>

                {errorMsg && (
                  <span className="text-danger block text-[10px] font-bold">{errorMsg}</span>
                )}

                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full px-4 py-3 bg-primary hover:bg-primary-ink text-white font-bold text-xs rounded-[6px] snappy-transition flex items-center justify-center gap-1.5 mt-2"
                >
                  {isSaving && <Loader2 size={12} className="animate-spin" />}
                  Simpan Perubahan
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
