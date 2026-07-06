import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { 
  FileText, 
  FileCheck, 
  Clock, 
  XCircle, 
  ClipboardList, 
  ArrowRight,
  TrendingUp
} from 'lucide-react'

export const revalidate = 0 // Disable cache to show live updates

export default async function AdminDashboardPage() {
  let stats = {
    diajukan: 0,
    diproses: 0,
    disetujui: 0,
    ditolak: 0,
    total: 0
  }
  let jenisCounts: Record<string, number> = {}
  let recentSubmissions: any[] = []

  try {
    const supabase = await createClient()

    // 1. Ambil agregasi statistik status & jenis
    const { data: allPengajuan } = await supabase
      .from('pengajuan_surat')
      .select('status, jenis_surat')

    if (allPengajuan) {
      stats.total = allPengajuan.length
      allPengajuan.forEach((p) => {
        const s = p.status.toLowerCase()
        if (s === 'diajukan') stats.diajukan++
        else if (s === 'diproses') stats.diproses++
        else if (s === 'disetujui') stats.disetujui++
        else if (s === 'ditolak') stats.ditolak++

        const jenis = p.jenis_surat
        jenisCounts[jenis] = (jenisCounts[jenis] || 0) + 1
      })
    }

    // 2. Ambil 5 pengajuan terbaru
    const { data: recents } = await supabase
      .from('pengajuan_surat')
      .select('id, kode_tiket, jenis_surat, nama, status, tanggal_pengajuan')
      .order('tanggal_pengajuan', { ascending: false })
      .limit(5)
    
    if (recents) {
      recentSubmissions = recents
    }
  } catch (error) {
    console.error('Gagal mengambil data dashboard admin:', error)
  }

  // Pengurutan jenis surat populer
  const sortedJenis = Object.entries(jenisCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)

  return (
    <div className="flex flex-col gap-8 text-ink font-sans max-w-5xl">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          Ringkasan Layanan Administrasi
        </h1>
        <p className="text-xs md:text-sm text-muted mt-1">
          Pantau status pendaftaran pengajuan surat warga Desa Pagongan hari ini.
        </p>
      </div>

      {/* Grid Status Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Diajukan */}
        <div className="p-5 rounded-[6px] bg-white border border-hairline flex items-center gap-4">
          <div className="p-3 bg-bg text-[#022114] rounded-sm shrink-0">
            <ClipboardList size={20} />
          </div>
          <div>
            <span className="block text-2xl md:text-3xl font-extrabold text-ink font-mono leading-none">
              {stats.diajukan}
            </span>
            <span className="block text-[10px] font-bold text-muted mt-2 uppercase tracking-wider">
              Diajukan
            </span>
          </div>
        </div>

        {/* Diproses */}
        <div className="p-5 rounded-[6px] bg-white border border-hairline flex items-center gap-4">
          <div className="p-3 bg-bg text-amber-600 rounded-sm shrink-0">
            <Clock size={20} />
          </div>
          <div>
            <span className="block text-2xl md:text-3xl font-extrabold text-ink font-mono leading-none">
              {stats.diproses}
            </span>
            <span className="block text-[10px] font-bold text-muted mt-2 uppercase tracking-wider">
              Diproses
            </span>
          </div>
        </div>

        {/* Disetujui */}
        <div className="p-5 rounded-[6px] bg-white border border-hairline flex items-center gap-4">
          <div className="p-3 bg-bg text-primary rounded-sm shrink-0">
            <FileCheck size={20} />
          </div>
          <div>
            <span className="block text-2xl md:text-3xl font-extrabold text-ink font-mono leading-none">
              {stats.disetujui}
            </span>
            <span className="block text-[10px] font-bold text-muted mt-2 uppercase tracking-wider">
              Disetujui
            </span>
          </div>
        </div>

        {/* Ditolak */}
        <div className="p-5 rounded-[6px] bg-white border border-hairline flex items-center gap-4">
          <div className="p-3 bg-bg text-danger rounded-sm shrink-0">
            <XCircle size={20} />
          </div>
          <div>
            <span className="block text-2xl md:text-3xl font-extrabold text-ink font-mono leading-none">
              {stats.ditolak}
            </span>
            <span className="block text-[10px] font-bold text-muted mt-2 uppercase tracking-wider">
              Ditolak
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Recents and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Submissions */}
        <div className="lg:col-span-8 bg-white border border-hairline rounded-[6px] overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
            <h2 className="font-bold text-ink text-xs uppercase tracking-wider flex items-center gap-2">
              <ClipboardList size={16} className="text-primary" />
              Pengajuan Surat Terbaru
            </h2>
            <Link
              href="/admin/pengajuan"
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 transition-colors"
            >
              Kelola Semua
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="overflow-x-auto text-xs">
            {recentSubmissions.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg font-mono font-bold text-muted uppercase tracking-wider border-b border-hairline">
                    <th className="px-6 py-4">Kode Tiket</th>
                    <th className="px-6 py-4">Nama Warga</th>
                    <th className="px-6 py-4">Jenis Surat</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {recentSubmissions.map((p) => (
                    <tr key={p.id} className="hover:bg-surface-alt snappy-transition">
                      <td className="px-6 py-4 font-mono font-bold text-primary tracking-wide text-xs uppercase">
                        {p.kode_tiket}
                      </td>
                      <td className="px-6 py-4 font-bold text-ink">{p.nama}</td>
                      <td className="px-6 py-4 text-muted">{p.jenis_surat}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block rounded-[4px] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                            p.status.toLowerCase() === 'diajukan'
                              ? 'bg-zinc-100 text-muted border border-zinc-200'
                              : p.status.toLowerCase() === 'diproses'
                              ? 'bg-amber-50 text-amber-800 border border-amber-150'
                              : p.status.toLowerCase() === 'disetujui'
                              ? 'bg-emerald-50 text-[#1B5E20] border border-emerald-100'
                              : 'bg-red-50 text-red-800 border border-red-150'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/admin/pengajuan`}
                          onClick={() => {
                            // Link direct can trigger the dashboard table directly
                          }}
                          className="inline-flex items-center gap-1 bg-primary hover:bg-primary-ink text-white px-3 py-1.5 rounded-[4px] font-bold text-xxs tracking-wide snappy-transition"
                        >
                          Buka Daftar
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-12 text-muted italic text-xs">
                Belum ada pengajuan masuk.
              </div>
            )}
          </div>
        </div>

        {/* Popular Letters Analytics */}
        <div className="lg:col-span-4 bg-white border border-hairline rounded-[6px] p-6 flex flex-col gap-6">
          <h2 className="font-bold text-ink text-xs uppercase tracking-wider flex items-center gap-2 border-b border-hairline pb-4">
            <TrendingUp size={16} className="text-primary" />
            Surat Terpopuler
          </h2>

          <div className="flex flex-col gap-4 text-xs">
            {sortedJenis.length > 0 ? (
              sortedJenis.map(([name, count]) => {
                const percentage = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0
                return (
                  <div key={name} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-ink font-semibold">
                      <span className="truncate max-w-[200px]" title={name}>
                        {name}
                      </span>
                      <span>
                        {count} <span className="text-[10px] text-muted font-normal">({percentage}%)</span>
                      </span>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-1.5 w-full bg-bg border border-hairline rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-6 text-muted italic text-[11px]">
                Belum ada statistik tersedia.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
