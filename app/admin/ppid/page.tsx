'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { FolderOpen, Plus, Trash2, Edit, Save, X, Loader2, CheckCircle, AlertCircle, FileText } from 'lucide-react'

export default function AdminPpidPage() {
  const [documents, setDocuments] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Edit/Add modal state
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [judul, setJudul] = useState('')
  const [fileUrl, setFileUrl] = useState('')
  const [kategori, setKategori] = useState('Rencana Kerja')
  const [isSaving, setIsSaving] = useState(false)

  // Feedback states
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const supabase = createClient()

  const categories = ['Rencana Kerja', 'Keuangan', 'Regulasi', 'Info Publik Lainnya']

  useEffect(() => {
    fetchDocuments()
  }, [])

  const fetchDocuments = async () => {
    setIsLoading(true)
    const { data, error } = await supabase
      .from('dokumen_ppid')
      .select('*')
      .order('tanggal_upload', { ascending: false })
    setIsLoading(false)
    if (error) {
      setErrorMsg('Gagal memuat dokumen PPID.')
    } else if (data) {
      setDocuments(data)
    }
  }

  const handleEdit = (item: any) => {
    setEditId(item.id)
    setJudul(item.judul)
    setFileUrl(item.file_url)
    setKategori(item.kategori)
    setShowForm(true)
  }

  const handleAddNew = () => {
    setEditId(null)
    setJudul('')
    setFileUrl('')
    setKategori('Rencana Kerja')
    setShowForm(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setErrorMsg('')
    setSuccessMsg('')

    const payload = {
      judul: judul.trim(),
      file_url: fileUrl.trim(),
      kategori: kategori
    }

    let error
    if (editId) {
      const { error: err } = await supabase
        .from('dokumen_ppid')
        .update(payload)
        .eq('id', editId)
      error = err
    } else {
      const { error: err } = await supabase
        .from('dokumen_ppid')
        .insert(payload)
      error = err
    }

    setIsSaving(false)
    if (error) {
      setErrorMsg('Gagal menyimpan dokumen PPID.')
    } else {
      setSuccessMsg('Dokumen PPID berhasil disimpan.')
      setShowForm(false)
      fetchDocuments()
    }
  }

  const handleDelete = async (id: string) => {
    const confirm = window.confirm('Apakah Anda yakin ingin menghapus dokumen PPID ini?')
    if (!confirm) return

    const { error } = await supabase
      .from('dokumen_ppid')
      .delete()
      .eq('id', id)

    if (error) {
      setErrorMsg('Gagal menghapus dokumen.')
    } else {
      setSuccessMsg('Dokumen PPID berhasil dihapus.')
      fetchDocuments()
    }
  }

  return (
    <div className="flex flex-col gap-8 text-ink font-sans max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Kelola Dokumen PPID</h1>
          <p className="text-xs md:text-sm text-muted mt-1">Daftar arsip dokumen publik kelurahan yang dapat diakses publik.</p>
        </div>
        {!showForm && (
          <button
            onClick={handleAddNew}
            className="px-4 py-2 bg-primary hover:bg-[#155231] text-white font-bold text-xs rounded-[6px] snappy-transition flex items-center gap-1.5"
          >
            <Plus size={14} />
            Tambah Dokumen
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
            <h2 className="text-sm font-bold uppercase tracking-wider">{editId ? 'Edit Dokumen' : 'Tambah Dokumen Baru'}</h2>
            <button onClick={() => setShowForm(false)} className="text-muted hover:text-ink">
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSave} className="flex flex-col gap-5 text-xs max-w-lg">
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Judul Dokumen</label>
              <input
                type="text"
                required
                placeholder="Contoh: Rencana Kerja Pemerintah Desa (RKPDes) 2026"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Kategori Dokumen</label>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Tautan File Dokumen (URL)</label>
              <input
                type="url"
                required
                placeholder="https://example.com/files/dokumen.pdf"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                className="w-full px-3 py-2 border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary bg-bg"
              />
            </div>

            <div className="flex justify-end gap-3 mt-4 border-t border-hairline pt-4">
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
                Simpan Dokumen
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white border border-hairline rounded-[6px] overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center p-12 text-muted">
              <Loader2 className="animate-spin mr-2" size={16} />
              Memuat dokumen...
            </div>
          ) : documents.length > 0 ? (
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg font-mono font-bold text-muted uppercase tracking-wider border-b border-hairline">
                    <th className="px-6 py-4">Judul Dokumen</th>
                    <th className="px-6 py-4">Kategori</th>
                    <th className="px-6 py-4">Tanggal Diupload</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {documents.map((item) => (
                    <tr key={item.id} className="hover:bg-surface-alt snappy-transition">
                      <td className="px-6 py-4 font-bold text-ink flex items-center gap-2">
                        <FileText size={14} className="text-primary shrink-0" />
                        <span className="truncate max-w-sm md:max-w-md block" title={item.judul}>{item.judul}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 rounded-[4px] font-semibold text-[10px] bg-emerald-50 text-primary border border-primary/10">
                          {item.kategori}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-muted">
                        {new Date(item.tanggal_upload).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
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
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-muted italic text-xs">
              Belum ada dokumen PPID terdaftar. Klik "Tambah Dokumen" untuk mengunggah dokumen baru.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
