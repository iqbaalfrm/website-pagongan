import { createClient } from '@/lib/supabase/server'
import FormPengajuan from '@/components/FormPengajuan'

export const revalidate = 0 // Disable cache to show live updates

export default async function AjukanSuratPage() {
  let jenisSuratList = [
    { id: '1', nama_jenis: 'Surat Keterangan Tidak Mampu (SKTM)' },
    { id: '2', nama_jenis: 'Surat Keterangan Domisili' },
    { id: '3', nama_jenis: 'Surat Pengantar KTP / KK' },
    { id: '4', nama_jenis: 'Surat Keterangan Usaha (SKU)' }
  ]

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('jenis_surat')
      .select('id, nama_jenis, field_tambahan')
      .order('nama_jenis')
    
    if (data && data.length > 0) {
      jenisSuratList = data
    }
  } catch (error) {
    console.error('Gagal memuat jenis surat dari Supabase, menggunakan fallback:', error)
  }

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Layanan Mandiri Surat</h1>
          <p className="text-sm md:text-base text-emerald-200 max-w-xl mx-auto">
            Silakan lengkapi formulir pengajuan di bawah ini. Harap pastikan data yang Anda masukkan sesuai dengan KTP dan KK asli.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <FormPengajuan jenisSuratList={jenisSuratList} />
      </section>
    </div>
  )
}
