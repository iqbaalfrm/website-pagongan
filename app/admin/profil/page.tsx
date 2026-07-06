'use client'

import { useState } from 'react'
import { Building2, Save, Users, Landmark, AlertCircle, CheckCircle, Loader2 } from 'lucide-react'

export default function AdminProfilPage() {
  const [activeTab, setActiveTab] = useState('umum')
  
  // Form State Umum
  const [sejarah, setSejarah] = useState(
    'Nama Desa Pagongan secara historis erat kaitannya dengan keberadaan alat musik tradisional Jawa, yaitu Gong. Konon pada zaman dahulu di wilayah ini, terdapat perajin gong yang sangat termasyhur...'
  )
  const [visi, setVisi] = useState(
    'Terwujudnya Desa Pagongan yang Maju, Adil, Sejahtera, Transparan, dan Agamis Berbasis Gotong Royong dan Teknologi Informasi Kependudukan.'
  )

  // Form State Aparatur
  const [perangkat, setPerangkat] = useState([
    { nama: 'H. Moch. Ali, S.E.', jabatan: 'Kepala Desa' },
    { nama: 'Drs. Teguh Santoso', jabatan: 'Sekretaris Desa' },
    { nama: 'Siti Rahmawati, A.Md.', jabatan: 'Kaur Keuangan' },
    { nama: 'Budi Hartono', jabatan: 'Kaur Umum & Perencanaan' },
  ])

  // UI State
  const [isSaving, setIsSaving] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setSuccessMsg('')

    setTimeout(() => {
      setIsSaving(false)
      setSuccessMsg('Informasi profil dan aparatur desa berhasil diperbarui.')
    }, 1000)
  }

  const handlePerangkatChange = (index: number, field: string, value: string) => {
    const updated = [...perangkat]
    updated[index] = { ...updated[index], [field]: value }
    setPerangkat(updated)
  }

  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
          Kelola Informasi Profil Desa
        </h1>
        <p className="text-sm text-muted mt-1">
          Perbarui data sejarah, visi, misi, dan susunan kepengurusan perangkat Desa Pagongan.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-primary/10 border border-primary/20 text-primary rounded-[6px] text-xs flex items-center gap-2">
          <CheckCircle size={16} className="shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-hairline pb-2">
        <button
          onClick={() => setActiveTab('umum')}
          className={`px-4 py-2 text-sm font-semibold rounded-[6px] transition-all ${
            activeTab === 'umum'
              ? 'bg-primary text-white'
              : 'text-muted hover:text-ink'
          }`}
        >
          Sejarah & Visi Misi
        </button>
        <button
          onClick={() => setActiveTab('aparatur')}
          className={`px-4 py-2 text-sm font-semibold rounded-[6px] transition-all ${
            activeTab === 'aparatur'
              ? 'bg-primary text-white'
              : 'text-muted hover:text-ink'
          }`}
        >
          Susunan Aparatur Desa
        </button>
      </div>

      {/* Form Content */}
      <div className="bg-white border border-hairline rounded-[6px] p-6 md:p-8">
        <form onSubmit={handleSave} className="flex flex-col gap-6 text-sm">
          {activeTab === 'umum' ? (
            <div className="flex flex-col gap-5">
              <h2 className="text-base font-bold text-ink flex items-center gap-2 border-b border-hairline pb-3">
                <Landmark className="text-primary" size={18} />
                Narasi Sejarah & Visi Misi
              </h2>

              {/* Sejarah */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-ink">Narasi Sejarah Singkat</label>
                <textarea
                  rows={6}
                  value={sejarah}
                  onChange={(e) => setSejarah(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none resize-none"
                />
              </div>

              {/* Visi */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-ink">Visi Utama Desa</label>
                <textarea
                  rows={3}
                  value={visi}
                  onChange={(e) => setVisi(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none resize-none"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <h2 className="text-base font-bold text-ink flex items-center gap-2 border-b border-hairline pb-3">
                <Users className="text-primary" size={18} />
                Susunan Jabatan Aparatur Desa
              </h2>

              <div className="flex flex-col gap-4">
                {perangkat.map((staf, index) => (
                  <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end p-4 rounded-[6px] border border-hairline bg-surface-alt">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-muted font-bold uppercase tracking-wide">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        value={staf.nama}
                        onChange={(e) => handlePerangkatChange(index, 'nama', e.target.value)}
                        className="w-full px-3 py-2 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-muted font-bold uppercase tracking-wide">Jabatan</label>
                      <input
                        type="text"
                        required
                        value={staf.jabatan}
                        onChange={(e) => handlePerangkatChange(index, 'jabatan', e.target.value)}
                        className="w-full px-3 py-2 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-3 bg-accent hover:bg-amber-500 text-ink rounded-[6px] font-semibold flex items-center justify-center gap-1.5 self-start disabled:opacity-50 transition-all mt-2"
          >
            {isSaving ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Save size={16} />
            )}
            Simpan Konfigurasi
          </button>
        </form>
      </div>
    </div>
  )
}
