'use client'

import { useState, useEffect } from 'react'
import { createBerita, deleteBerita } from '@/app/actions/news'
import { createClient } from '@/lib/supabase/client'
import { Newspaper, Trash2, Plus, AlertCircle, CheckCircle, Calendar, User, Loader2 } from 'lucide-react'

export default function AdminBeritaPage() {
  // List State
  const [newsList, setNewsList] = useState<any[]>([])
  const [isFetching, setIsFetching] = useState(true)

  // Form State
  const [judul, setJudul] = useState('')
  const [isi, setIsi] = useState('')
  const [kategori, setKategori] = useState('Kegiatan')
  const [penulis, setPenulis] = useState('')
  const [gambar, setGambar] = useState('')

  // UI State
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)

  const supabase = createClient()

  // Fetch all news
  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from('berita')
        .select('*')
        .order('tanggal_publish', { ascending: false })
      
      if (error) {
        console.error(error)
        setErrorMsg('Gagal memuat daftar berita.')
      } else if (data) {
        setNewsList(data)
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Gagal terhubung ke database.')
    } finally {
      setIsFetching(false)
    }
  }

  useEffect(() => {
    fetchNews()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      const res = await createBerita({
        judul,
        isi,
        kategori,
        penulis,
        gambar
      })

      if (res.success) {
        setSuccessMsg(res.message || 'Berita berhasil diterbitkan.')
        setJudul('')
        setIsi('')
        setPenulis('')
        setGambar('')
        setShowAddForm(false)
        fetchNews()
      } else {
        setErrorMsg(res.message || 'Gagal menyimpan berita.')
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Gagal menghubungi server.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm('Apakah Anda yakin ingin menghapus berita ini?')
    if (!confirmDelete) return

    setIsDeleting(id)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      const res = await deleteBerita(id)
      if (res.success) {
        setSuccessMsg(res.message || 'Berita berhasil dihapus.')
        fetchNews()
      } else {
        setErrorMsg(res.message || 'Gagal menghapus berita.')
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Gagal menghubungi server.')
    } finally {
      setIsDeleting(null)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
          Kelola Berita & Pengumuman Desa
        </h1>
        <p className="text-sm text-muted mt-1">
          Tulis, sunting, atau hapus konten publikasi resmi Desa Pagongan.
        </p>
      </div>
      <button
        onClick={() => setShowAddForm(!showAddForm)}
        className="inline-flex items-center gap-1.5 rounded-[6px] bg-accent hover:bg-amber-500 text-ink px-4 py-2.5 text-sm font-semibold transition-all self-start"
      >
        <Plus size={16} />
        {showAddForm ? 'Batal Tambah' : 'Tambah Berita Baru'}
      </button>
      </div>

      {/* Messages */}
      {errorMsg && (
        <div className="p-4 bg-red-50 border border-danger/25 text-danger rounded-[6px] text-xs flex items-center gap-2">
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-primary/10 border border-primary/20 text-primary rounded-[6px] text-xs flex items-center gap-2">
          <CheckCircle size={16} className="shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Add Form Panel */}
      {showAddForm && (
        <div className="bg-white border border-hairline rounded-[6px] p-6 max-w-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
            <h2 className="text-base font-bold text-ink border-b border-hairline pb-3">
              Tulis Berita Desa Baru
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Judul */}
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="font-bold text-ink">Judul Berita *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Gotong Royong Kerja Bakti RW 03"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
                />
              </div>

              {/* Kategori */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-ink">Kategori Berita *</label>
                <select
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
                >
                  <option value="Kegiatan">Kegiatan</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Info Penting">Info Penting</option>
                </select>
              </div>

              {/* Penulis */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-ink">Penulis/Narasumber *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Sekretaris Desa"
                  value={penulis}
                  onChange={(e) => setPenulis(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
                />
              </div>

              {/* URL Gambar */}
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="font-bold text-ink">
                  Tautan URL Gambar <span className="text-muted font-normal">(Opsional)</span>
                </label>
                <input
                  type="url"
                  placeholder="Contoh: https://images.unsplash.com/..."
                  value={gambar}
                  onChange={(e) => setGambar(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
                />
              </div>

              {/* Isi */}
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="font-bold text-ink">Konten/Isi Berita *</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Ketik isi berita lengkap di sini..."
                  value={isi}
                  onChange={(e) => setIsi(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-3 bg-accent hover:bg-amber-500 text-ink rounded-[6px] font-semibold flex items-center justify-center gap-1.5 self-start disabled:opacity-50 transition-all mt-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="animate-spin" size={14} />
                  Menerbitkan...
                </>
              ) : (
                <>Terbitkan Berita</>
              )}
            </button>
          </form>
        </div>
      )}

      {/* News Table Catalog */}
      <div className="bg-white border border-hairline rounded-[6px] overflow-hidden">
        {isFetching ? (
          <div className="flex h-40 items-center justify-center text-muted text-sm">
            <Loader2 className="animate-spin mr-2" size={18} />
            Memuat daftar berita...
          </div>
        ) : newsList.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-bg text-xxs font-bold font-mono text-muted uppercase border-b border-hairline">
                  <th className="px-6 py-4">Judul Berita</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Penulis</th>
                  <th className="px-6 py-4">Tanggal Publish</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {newsList.map((berita) => (
                  <tr key={berita.id} className="hover:bg-surface-alt transition-colors snappy-transition">
                    <td className="px-6 py-4 font-semibold text-ink max-w-xs truncate">
                      {berita.judul}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block rounded-[4px] bg-primary/10 px-2 py-0.5 text-xxs font-bold uppercase tracking-wider text-primary border border-primary/20">
                        {berita.kategori}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted">{berita.penulis}</td>
                    <td className="px-6 py-4 text-muted text-xs">
                      {new Date(berita.tanggal_publish).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDelete(berita.id)}
                        disabled={isDeleting === berita.id}
                        className="inline-flex items-center gap-1 text-danger hover:text-red-500 p-2 hover:bg-red-50 rounded-[4px] transition-all"
                        title="Hapus Berita"
                      >
                        {isDeleting === berita.id ? (
                          <Loader2 className="animate-spin" size={16} />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-muted text-sm italic">
            Belum ada berita yang diterbitkan. Klik &quot;Tambah Berita Baru&quot; di atas.
          </div>
        )}
      </div>
    </div>
  )
}
