'use client'

import { useState, useEffect } from 'react'
import { createGaleri, deleteGaleri } from '@/app/actions/gallery'
import { createClient } from '@/lib/supabase/client'
import { Image as ImageIcon, Trash2, Plus, AlertCircle, CheckCircle, Calendar, Loader2 } from 'lucide-react'

export default function AdminGaleriPage() {
  // List State
  const [galeriList, setGaleriList] = useState<any[]>([])
  const [isFetching, setIsFetching] = useState(true)

  // Form State
  const [judul, setJudul] = useState('')
  const [fileMedia, setFileMedia] = useState('')

  // UI State
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)

  const supabase = createClient()

  // Fetch all gallery items
  const fetchGaleri = async () => {
    try {
      const { data, error } = await supabase
        .from('galeri')
        .select('*')
        .order('tanggal_upload', { ascending: false })
      
      if (error) {
        console.error(error)
        setErrorMsg('Gagal memuat galeri.')
      } else if (data) {
        setGaleriList(data)
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Gagal terhubung ke database.')
    } finally {
      setIsFetching(false)
    }
  }

  useEffect(() => {
    fetchGaleri()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      const res = await createGaleri({
        judul,
        file_media: fileMedia
      })

      if (res.success) {
        setSuccessMsg(res.message || 'Dokumentasi berhasil ditambahkan.')
        setJudul('')
        setFileMedia('')
        setShowAddForm(false)
        fetchGaleri()
      } else {
        setErrorMsg(res.message || 'Gagal menyimpan dokumentasi.')
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Gagal menghubungi server.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm('Apakah Anda yakin ingin menghapus foto dokumentasi ini?')
    if (!confirmDelete) return

    setIsDeleting(id)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      const res = await deleteGaleri(id)
      if (res.success) {
        setSuccessMsg(res.message || 'Foto berhasil dihapus.')
        fetchGaleri()
      } else {
        setErrorMsg(res.message || 'Gagal menghapus foto.')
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
          Kelola Galeri Foto Desa
        </h1>
        <p className="text-sm text-muted mt-1">
          Unggah atau hapus dokumentasi dokumentasi visual kegiatan Desa Pagongan.
        </p>
      </div>
      <button
        onClick={() => setShowAddForm(!showAddForm)}
        className="inline-flex items-center gap-1.5 rounded-[6px] bg-accent hover:bg-amber-500 text-ink px-4 py-2.5 text-sm font-semibold transition-all self-start"
      >
        <Plus size={16} />
        {showAddForm ? 'Batal Tambah' : 'Unggah Foto Baru'}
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
        <div className="bg-white border border-hairline rounded-[6px] p-6 max-w-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
            <h2 className="text-base font-bold text-ink border-b border-hairline pb-3">
              Tambahkan Foto Dokumentasi Baru
            </h2>

            <div className="flex flex-col gap-4">
              {/* Judul */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-ink">Judul Kegiatan *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Rapat Koordinasi Posyandu Mawar"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
                />
              </div>

              {/* URL File Media */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-ink">Tautan URL Gambar *</label>
                <input
                  type="url"
                  required
                  placeholder="Contoh: https://images.unsplash.com/..."
                  value={fileMedia}
                  onChange={(e) => setFileMedia(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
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
                  Mengunggah...
                </>
              ) : (
                <>Simpan Foto</>
              )}
            </button>
          </form>
        </div>
      )}

      {/* Gallery Table Catalog */}
      <div className="bg-white border border-hairline rounded-[6px] overflow-hidden">
        {isFetching ? (
          <div className="flex h-40 items-center justify-center text-muted text-sm">
            <Loader2 className="animate-spin mr-2" size={18} />
            Memuat daftar galeri...
          </div>
        ) : galeriList.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-bg text-xxs font-bold font-mono text-muted uppercase border-b border-hairline">
                  <th className="px-6 py-4">Nama Dokumentasi / Judul</th>
                  <th className="px-6 py-4">Tautan Berkas</th>
                  <th className="px-6 py-4">Tanggal Diunggah</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {galeriList.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-alt transition-colors snappy-transition">
                    <td className="px-6 py-4 font-semibold text-ink max-w-xs truncate">
                      {item.judul}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-muted max-w-xs truncate">
                      <a href={item.file_media} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary">
                        {item.file_media}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-muted text-xs">
                      {new Date(item.tanggal_upload).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={isDeleting === item.id}
                        className="inline-flex items-center gap-1 text-danger hover:text-red-500 p-2 hover:bg-red-50 rounded-[4px] transition-all"
                        title="Hapus Foto"
                      >
                        {isDeleting === item.id ? (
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
            Belum ada dokumentasi foto yang diunggah. Klik &quot;Unggah Foto Baru&quot; di atas.
          </div>
        )}
      </div>
    </div>
  )
}
