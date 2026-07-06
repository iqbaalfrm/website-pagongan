'use client'

import { useState } from 'react'
import { submitPengaduan, lookupPengaduan } from '@/app/actions/pengaduan'
import { FileText, Search, Loader2, AlertCircle, CheckCircle } from 'lucide-react'

export default function PengaduanPage() {
  const [activeTab, setActiveTab] = useState<'kirim' | 'lacak'>('kirim')

  // Form submit state
  const [nama, setNama] = useState('')
  const [noHp, setNoHp] = useState('')
  const [isiPengaduan, setIsiPengaduan] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string; kodeTiket?: string } | null>(null)

  // Form lacak state
  const [ticketQuery, setTicketQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [searchResult, setSearchResult] = useState<any | null>(null)
  const [searchError, setSearchError] = useState('')

  const handleKirim = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitResult(null)

    const res = await submitPengaduan({ nama, noHp, isiPengaduan })
    setIsSubmitting(false)
    setSubmitResult(res)

    if (res.success) {
      setNama('')
      setNoHp('')
      setIsiPengaduan('')
    }
  }

  const handleLacak = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!ticketQuery.trim()) return
    setIsSearching(true)
    setSearchError('')
    setSearchResult(null)

    const res = await lookupPengaduan(ticketQuery)
    setIsSearching(false)
    if (res.success && res.data) {
      setSearchResult(res.data)
    } else {
      setSearchError(res.message || 'Gagal mencari kode tiket.')
    }
  }

  return (
    <div className="w-full px-4 md:px-16 mx-auto max-w-7xl pt-24 pb-28 flex flex-col gap-12 text-ink font-sans">
      {/* Header */}
      <div className="flex flex-col gap-3 max-w-xl">
        <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
          Pelayanan Pengaduan
        </span>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Pengaduan Warga
        </h1>
        <p className="text-sm md:text-base text-muted leading-relaxed">
          Sampaikan masukan, aduan sarana prasarana, atau keluhan layanan publik Desa Pagongan secara langsung dan pantau proses penyelesaiannya.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-hairline pb-2">
        <button
          onClick={() => setActiveTab('kirim')}
          className={`pb-2 text-xs font-bold font-mono uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'kirim'
              ? 'border-primary text-primary font-bold'
              : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          Kirim Laporan
        </button>
        <button
          onClick={() => setActiveTab('lacak')}
          className={`pb-2 text-xs font-bold font-mono uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'lacak'
              ? 'border-primary text-primary font-bold'
              : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          Lacak Aduan
        </button>
      </div>

      {/* Tab Contents */}
      <div className="max-w-xl w-full">
        {activeTab === 'kirim' ? (
          <div className="flex flex-col gap-6">
            {submitResult && (
              <div className={`p-4 rounded-[6px] border text-xs flex gap-2.5 ${
                submitResult.success 
                  ? 'bg-emerald-50/50 border-emerald-250 text-emerald-800' 
                  : 'bg-red-50/50 border-red-250 text-red-800'
              }`}>
                {submitResult.success ? <CheckCircle size={16} className="shrink-0" /> : <AlertCircle size={16} className="shrink-0" />}
                <div className="flex flex-col gap-1.5">
                  <span className="font-bold">{submitResult.message}</span>
                  {submitResult.kodeTiket && (
                    <span className="font-mono text-sm block mt-1 bg-white border border-emerald-200 px-3 py-1.5 rounded-[4px] w-fit text-primary font-bold">
                      KODE TIKET: {submitResult.kodeTiket}
                    </span>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleKirim} className="flex flex-col gap-5 bg-white border border-hairline p-6 md:p-8 rounded-[6px]">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-ink">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama lengkap Anda"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-ink">Nomor WhatsApp</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: 081234567890"
                  value={noHp}
                  onChange={(e) => setNoHp(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-ink">Isi Pengaduan / Keluhan</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Tulis detail laporan aduan Anda..."
                  value={isiPengaduan}
                  onChange={(e) => setIsiPengaduan(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-hairline rounded-[6px] focus:ring-1 focus:ring-primary focus:border-primary resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary hover:bg-[#155231] text-white px-6 py-3.5 rounded-[6px] font-bold text-xs snappy-transition flex items-center justify-center gap-1.5 disabled:opacity-50 mt-2"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={14} /> : <FileText size={14} />}
                Kirim Laporan
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Lacak form */}
            <form onSubmit={handleLacak} className="flex gap-2 bg-white border border-hairline p-4 rounded-[6px] items-center">
              <input
                type="text"
                required
                placeholder="Masukkan Kode Tiket Pengaduan (e.g. PGD-2026-X73Y)"
                value={ticketQuery}
                onChange={(e) => setTicketQuery(e.target.value)}
                className="flex-grow px-3 py-2 text-xs font-mono border border-hairline rounded-[6px] uppercase tracking-wide placeholder:normal-case focus:ring-1 focus:ring-primary focus:border-primary"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="px-5 py-2.5 bg-primary hover:bg-[#155231] text-white font-bold text-xs rounded-[6px] snappy-transition shrink-0 flex items-center gap-1"
              >
                {isSearching ? <Loader2 className="animate-spin" size={12} /> : <Search size={12} />}
                Cari
              </button>
            </form>

            {searchError && (
              <div className="p-4 bg-red-50/50 border border-red-250 text-red-800 text-xs rounded-[6px] flex gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{searchError}</span>
              </div>
            )}

            {searchResult && (
              <div className="bg-white border border-hairline rounded-[6px] p-6 md:p-8 flex flex-col gap-6">
                <div className="flex justify-between items-center border-b border-hairline pb-4">
                  <span className="font-mono text-xs text-muted block uppercase tracking-wider">Detail Aduan</span>
                  <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider ${
                    searchResult.status === 'Selesai' 
                      ? 'bg-emerald-50/50 text-[#1B5E20] border border-emerald-200' 
                      : searchResult.status === 'Diproses'
                      ? 'bg-amber-50/50 text-amber-800 border border-amber-200'
                      : 'bg-zinc-100 text-muted border border-zinc-200'
                  }`}>
                    {searchResult.status}
                  </span>
                </div>

                <div className="flex flex-col gap-4 text-xs">
                  <div>
                    <span className="text-muted block mb-0.5">Kode Tiket:</span>
                    <span className="font-mono font-bold text-sm text-primary uppercase tracking-wide">{searchResult.kode_tiket}</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-0.5">Nama Pengadu:</span>
                    <span className="font-bold text-ink">{searchResult.nama}</span>
                  </div>
                  <div>
                    <span className="text-muted block mb-0.5">Tanggal Aduan:</span>
                    <span className="font-mono text-muted">
                      {new Date(searchResult.tanggal).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted block mb-0.5">Isi Laporan:</span>
                    <p className="p-3 bg-bg border border-hairline rounded-[4px] text-ink leading-relaxed whitespace-pre-wrap">
                      {searchResult.isi_pengaduan}
                    </p>
                  </div>

                  {searchResult.catatan_admin && (
                    <div className="border-t border-hairline pt-4 mt-2">
                      <span className="text-muted block mb-0.5 font-bold">Respon Perangkat Desa:</span>
                      <p className="p-3 bg-amber-50/30 border border-amber-200 rounded-[4px] text-ink leading-relaxed">
                        {searchResult.catatan_admin}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
