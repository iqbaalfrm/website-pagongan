'use client'

import { useState, useEffect } from 'react'
import { updateStatistik } from '@/app/actions/admin'
import { createClient } from '@/lib/supabase/client'
import { BarChart3, AlertCircle, CheckCircle, Loader2 } from 'lucide-react'

export default function AdminStatistikPage() {
  const [penduduk, setPenduduk] = useState(4500)
  const [kk, setKk] = useState(1200)
  const [rt, setRt] = useState(18)
  const [rw, setRw] = useState(4)

  const [isFetching, setIsFetching] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const supabase = createClient()

  // Ambil data statistik saat ini
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data, error } = await supabase
          .from('statistik_desa')
          .select('*')
          .limit(1)
          .maybeSingle()

        if (error) {
          console.error(error)
          setErrorMsg('Gagal memuat data dari database.')
        } else if (data) {
          setPenduduk(data.jumlah_penduduk)
          setKk(data.jumlah_kk)
          setRt(data.jumlah_rt)
          setRw(data.jumlah_rw)
        }
      } catch (err) {
        console.error(err)
        setErrorMsg('Terjadi kesalahan jaringan.')
      } finally {
        setIsFetching(false)
      }
    }
    fetchStats()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      const res = await updateStatistik({
        jumlah_penduduk: Number(penduduk),
        jumlah_kk: Number(kk),
        jumlah_rt: Number(rt),
        jumlah_rw: Number(rw)
      })

      if (res.success) {
        setSuccessMsg(res.message || 'Statistik desa berhasil disimpan.')
      } else {
        setErrorMsg(res.message || 'Gagal menyimpan statistik.')
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Gagal menghubungi server.')
    } finally {
      setIsSaving(false)
    }
  }

  if (isFetching) {
    return (
      <div className="flex h-64 items-center justify-center text-zinc-400">
        <Loader2 className="animate-spin mr-2" size={20} />
        Memuat data statistik desa...
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
          Edit Statistik Demografi Desa
        </h1>
        <p className="text-sm text-muted mt-1">
          Ubah angka populasi dan rukun warga untuk ditampilkan di halaman beranda publik.
        </p>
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

      {/* Form */}
      <div className="bg-white border border-hairline rounded-[6px] p-6 md:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <h2 className="text-base font-bold text-ink flex items-center gap-2 border-b border-hairline pb-3">
            <BarChart3 className="text-primary" size={18} />
            Data Kependudukan Desa Pagongan
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            {/* Jumlah Penduduk */}
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Jumlah Penduduk (Jiwa)</label>
              <input
                type="number"
                required
                min={0}
                value={penduduk}
                onChange={(e) => setPenduduk(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
              />
            </div>

            {/* Jumlah KK */}
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Jumlah Kepala Keluarga (KK)</label>
              <input
                type="number"
                required
                min={0}
                value={kk}
                onChange={(e) => setKk(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
              />
            </div>

            {/* Jumlah RT */}
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Jumlah Rukun Tetangga (RT)</label>
              <input
                type="number"
                required
                min={0}
                value={rt}
                onChange={(e) => setRt(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
              />
            </div>

            {/* Jumlah RW */}
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-ink">Jumlah Rukun Warga (RW)</label>
              <input
                type="number"
                required
                min={0}
                value={rw}
                onChange={(e) => setRw(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-3 bg-accent hover:bg-amber-500 text-ink rounded-[6px] font-semibold transition-all flex items-center justify-center gap-2 self-start disabled:opacity-50"
          >
            {isSaving ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Menyimpan...
              </>
            ) : (
              <>Simpan Perubahan</>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
