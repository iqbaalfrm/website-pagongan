'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Landmark, Plus, Trash2, Edit, Save, X, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

export default function AdminApbdesPage() {
  const [records, setRecords] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Edit/Add modal state
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [tahun, setTahun] = useState(new Date().getFullYear())
  const [pendapatan, setPendapatan] = useState(0)
  const [belanja, setBelanja] = useState(0)
  const [pembiayaan, setPembiayaan] = useState(0)
  const [dokumenUrl, setDokumenUrl] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  // Feedback states
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const supabase = createClient()

  useEffect(() => {
    fetchRecords()
  }, [])

  const fetchRecords = async () => {
    setIsLoading(true)
    const { data, error } = await supabase
      .from('apbdes')
      .select('*')
      .order('tahun', { ascending: false })
    setIsLoading(false)
    if (error) {
      setErrorMsg('Gagal memuat data APBDesa.')
    } else if (data) {
      setRecords(data)
    }
  }

  const handleEdit = (item: any) => {
    setEditId(item.id)
    setTahun(item.tahun)
    setPendapatan(item.pendapatan)
    setBelanja(item.belanja)
    setPembiayaan(item.pembiayaan)
    setDokumenUrl(item.dokumen_url || '')
    setShowForm(true)
  }

  const handleAddNew = () => {
    setEditId(null)
    setTahun(new Date().getFullYear())
    setPendapatan(0)
    setBelanja(0)
    setPembiayaan(0)
    setDokumenUrl('')
    setShowForm(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setErrorMsg('')
    setSuccessMsg('')

    const payload = {
      tahun: Number(tahun),
      pendapatan: Number(pendapatan),
      belanja: Number(belanja),
      pembiayaan: Number(pembiayaan),
      dokumen_url: dokumenUrl.trim() || null
    }

    let error
    if (editId) {
      // Update
      const { error: err } = await supabase
        .from('apbdes')
        .update(payload)
        .eq('id', editId)
      error = err
    } else {
      // Insert
      const { error: err } = await supabase
        .from('apbdes')
        .insert(payload)
      error = err
    }

    setIsSaving(false)
    if (error) {
      setErrorMsg('Gagal menyimpan data APBDesa.')
    } else {
      setSuccessMsg('Data APBDesa berhasil disimpan.')
      setShowForm(false)
      fetchRecords()
    }
  }

  const handleDelete = async (id: string) => {
    const confirm = window.confirm('Apakah Anda yakin ingin menghapus data anggaran tahun ini?')
    if (!confirm) return

    const { error } = await supabase
      .from('apbdes')
      .delete()
      .eq('id', id)

    if (error) {
      setErrorMsg('Gagal menghapus anggaran.')
    } else {
      setSuccessMsg('Data anggaran berhasil dihapus.')
      fetchRecords()
    }
  }

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(val)
  }

  return (
    <div className="flex flex-col gap-8 text-ink font-sans max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Kelola APBDesa</h1>
          <p className="text-xs md:text-sm text-muted mt-1">Transparansi realisasi Anggaran Pendapatan dan Belanja Desa.</p>
        </div>
        {!showForm && (
          <button
            onClick={handleAddNew}
            className="px-4 py-2 bg-primary hover:bg-[#155231] text-white font-bold text-xs rounded-[6px] snappy-transition flex items-center gap-1.5"
          >
            <Plus size={14} />
            Tambah Anggaran
          </button>
        )}
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-[6px] flex items-center gap-2">
          <CheckCircle size={14} className="shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs rounded-[6px] flex items-center gap-2">
          <AlertCircle size={14} className="shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {showForm ? (
        <div className="bg-white border border-hairline rounded-[6px] p-6 md:p-8">
          <div className="flex justify-between items-center border-b border-hairline pb-4 mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider">{editId ? 'Edit Anggaran' : 'Tambah Anggaran Baru'}</h2>
            <button onClick={() => setShowForm(false)} className="text-muted hover:text-ink">
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Tahun Anggaran</label>
              <input
                type="number"
                required
                value={tahun}
                onChange={(e) => setTahun(Number(e.target.value))}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Pendapatan Desa (Rp)</label>
              <input
                type="number"
                required
                value={pendapatan}
                onChange={(e) => setPendapatan(Number(e.target.value))}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Belanja Desa (Rp)</label>
              <input
                type="number"
                required
                value={belanja}
                onChange={(e) => setBelanja(Number(e.target.value))}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Pembiayaan Netto (Rp)</label>
              <input
                type="number"
                required
                value={pembiayaan}
                onChange={(e) => setPembiayaan(Number(e.target.value))}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="font-bold text-ink">Tautan Dokumen PDF (Opsional)</label>
              <input
                type="url"
                placeholder="https://example.com/apbdes-2026.pdf"
                value={dokumenUrl}
                onChange={(e) => setDokumenUrl(e.target.value)}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 mt-4 border-t border-hairline pt-4">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-hairline hover:bg-surface-alt rounded-[6px] font-bold text-xs text-muted hover:text-ink snappy-transition"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2 bg-primary hover:bg-[#155231] text-white rounded-[6px] font-bold text-xs snappy-transition flex items-center gap-1.5"
              >
                {isSaving && <Loader2 size={12} className="animate-spin" />}
                <Save size={12} />
                Simpan
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white border border-hairline rounded-[6px] overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center p-12 text-muted">
              <Loader2 className="animate-spin mr-2" size={16} />
              Memuat data...
            </div>
          ) : records.length > 0 ? (
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg font-mono font-bold text-muted uppercase tracking-wider border-b border-hairline">
                    <th className="px-6 py-4">Tahun</th>
                    <th className="px-6 py-4">Pendapatan</th>
                    <th className="px-6 py-4">Belanja</th>
                    <th className="px-6 py-4">Pembiayaan</th>
                    <th className="px-6 py-4">Surplus / Defisit</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {records.map((item) => {
                    const surplusDefisit = item.pendapatan - item.belanja
                    return (
                      <tr key={item.id} className="hover:bg-surface-alt snappy-transition">
                        <td className="px-6 py-4 font-bold font-mono text-sm text-primary">{item.tahun}</td>
                        <td className="px-6 py-4 font-mono">{formatRupiah(item.pendapatan)}</td>
                        <td className="px-6 py-4 font-mono text-danger">{formatRupiah(item.belanja)}</td>
                        <td className="px-6 py-4 font-mono">{formatRupiah(item.pembiayaan)}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-[4px] font-bold text-[9px] uppercase tracking-wide ${
                            surplusDefisit >= 0 ? 'bg-emerald-50 text-[#1B5E20]' : 'bg-red-50 text-red-800'
                          }`}>
                            {surplusDefisit >= 0 ? 'Surplus' : 'Defisit'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="p-1.5 hover:bg-primary/10 rounded-sm text-primary hover:text-primary-ink snappy-transition"
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1.5 hover:bg-red-50 rounded-sm text-danger snappy-transition"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-muted italic text-xs">
              Belum ada data anggaran terdaftar. Klik "Tambah Anggaran" untuk membuat data baru.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
