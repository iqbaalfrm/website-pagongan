import CekStatusForm from '@/components/CekStatusForm'

export const revalidate = 0 // Disable cache to show live updates

interface Props {
  searchParams: Promise<{ kode?: string }>
}

export default async function CekStatusPage({ searchParams }: Props) {
  const resolvedParams = await searchParams
  const initialCode = resolvedParams.kode

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Cek Status Pengajuan</h1>
          <p className="text-sm md:text-base text-emerald-200 max-w-xl mx-auto">
            Masukkan Kode Tiket unik Anda untuk memantau status verifikasi, catatan dari petugas, atau mengunduh surat PDF hasil pelayanan.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <CekStatusForm initialCode={initialCode} />
      </section>
    </div>
  )
}
