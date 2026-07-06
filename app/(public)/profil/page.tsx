import { Landmark, Eye, Compass, Users, MapPin } from 'lucide-react'

export default function ProfilPage() {
  const perangkatDesa = [
    { nama: 'H. Moch. Ali, S.E.', jabatan: 'Kepala Desa', deskripsi: 'Pimpinan & Penanggung Jawab Pemerintahan Desa' },
    { nama: 'Drs. Teguh Santoso', jabatan: 'Sekretaris Desa', deskripsi: 'Koordinator Administrasi & Pelayanan Publik' },
    { nama: 'Siti Rahmawati, A.Md.', jabatan: 'Kaur Keuangan', deskripsi: 'Pengelola & Bendahara Keuangan Desa' },
    { nama: 'Budi Hartono', jabatan: 'Kaur Umum & Perencanaan', deskripsi: 'Pengelola Aset & Penyusun Rencana Kegiatan' },
    { nama: 'Rian Hidayat', jabatan: 'Kasi Pemerintahan', deskripsi: 'Pelaksana Urusan Administrasi Kependudukan & RLS' },
    { nama: 'Dewi Lestari', jabatan: 'Kasi Kesejahteraan', deskripsi: 'Pelaksana Urusan Sosial, Bantuan & Pemberdayaan' },
    { nama: 'Ahmad Fauzi', jabatan: 'Kasi Pelayanan', deskripsi: 'Pelaksana Urusan Surat Keterangan & Layanan Warga' },
  ]

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Profil Desa Pagongan</h1>
          <p className="text-sm md:text-base text-emerald-200 max-w-xl mx-auto">
             Mengenal lebih dekat sejarah, arah kebijakan (visi & misi), serta struktur kepengurusan Pemerintah Desa Pagongan.
          </p>
        </div>
      </section>

      {/* Sejarah Desa */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5">
            <Landmark className="text-primary" size={28} />
            <h2 className="text-2xl font-bold tracking-tight text-ink">Sejarah Singkat</h2>
          </div>
          <div className="prose prose-emerald dark:prose-invert text-base leading-relaxed text-zinc-600 dark:text-zinc-350 flex flex-col gap-4 text-justify">
            <p>
              Nama **Desa Pagongan** secara historis erat kaitannya dengan keberadaan alat musik tradisional Jawa, yaitu **Gong**. Konon pada zaman dahulu di wilayah ini, terdapat perajin gong yang sangat termasyhur yang memasok berbagai gamelan ke wilayah kerajaan-kerajaan di tanah Jawa. Penduduk sekitar menjuluki wilayah pemukiman perajin tersebut sebagai *Gongan* atau tempat pembuatan gong, yang seiring berjalannya waktu berasimilasi menjadi kata **Pagongan**.
            </p>
            <p>
              Terletak di Kecamatan Talang, Kabupaten Tegal, Desa Pagongan bertransformasi dari desa agraris murni menjadi desa pemukiman semi-urban yang dinamis. Penduduk desa ini dikenal memiliki etos kerja yang tinggi, terutama dalam sektor industri logam mandiri, perdagangan, pertanian hortikultura, serta UMKM kuliner dan jasa. Keharmonisan kehidupan sosial bermasyarakat senantiasa dipertahankan melalui gotong royong dan tradisi lokal keagamaan yang kental.
            </p>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-zinc-150/40 dark:bg-zinc-800/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Visi */}
            <div className="flex flex-col gap-6 p-8 rounded-[6px] bg-white border border-hairline">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-[4px] bg-primary/10 text-primary">
                  <Eye size={24} />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-ink">Visi Desa</h3>
              </div>
              <p className="text-base text-ink leading-relaxed font-medium italic">
                &ldquo;Terwujudnya Desa Pagongan yang Maju, Adil, Sejahtera, Transparan, dan Agamis Berbasis Gotong Royong dan Teknologi Informasi Kependudukan.&rdquo;
              </p>
            </div>

            {/* Misi */}
            <div className="flex flex-col gap-6 p-8 rounded-[6px] bg-white border border-hairline">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-[4px] bg-primary/10 text-primary">
                  <Compass size={24} />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-ink">Misi Desa</h3>
              </div>
              <ul className="flex flex-col gap-3 text-sm text-muted leading-relaxed list-decimal pl-4">
                <li>Meningkatkan kualitas tata kelola pemerintahan desa yang bersih, transparan, dan akuntabel berbasis teknologi informasi (E-Government).</li>
                <li>Meningkatkan kualitas pelayanan administrasi publik yang cepat, mudah, dan ramah bagi seluruh warga tanpa pengecualian.</li>
                <li>Mendorong pertumbuhan ekonomi desa melalui pemberdayaan UMKM, sektor perdagangan lokal, serta optimalisasi BUMDes.</li>
                <li>Meningkatkan kualitas sarana prasarana infrastruktur desa yang merata, berkelanjutan, dan ramah lingkungan.</li>
                <li>Memperkokoh kerukunan antar-warga berdasarkan nilai-nilai gotong royong dan pembinaan rohani keagamaan.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 items-center">
          <div className="text-center flex flex-col gap-2">
            <div className="flex items-center gap-2 justify-center">
              <Users className="text-primary" size={24} />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Struktur Pemerintahan</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
              Aparatur Pemerintah Desa Pagongan
            </h2>
            <p className="text-sm text-muted max-w-md mx-auto">
              Perangkat desa yang bertugas mengelola pelayanan administrasi dan pembangunan kemasyarakatan.
            </p>
          </div>

          {/* Cards Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-6">
            {perangkatDesa.map((staf, index) => (
              <div
                key={index}
                className={`p-6 rounded-[6px] bg-white border border-hairline flex flex-col items-center text-center gap-3 transition-colors hover:bg-surface-alt ${
                  staf.jabatan === 'Kepala Desa' ? 'sm:col-span-2 lg:col-span-4 max-w-md mx-auto w-full border-primary/20 bg-primary/5' : ''
                }`}
              >
                {/* Avatar Placeholder */}
                <div className="h-16 w-16 rounded-[4px] bg-primary flex items-center justify-center text-white font-bold font-sans text-lg">
                  {staf.nama.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-ink text-base">{staf.nama}</h3>
                  <span className="block text-xs font-bold text-primary mt-0.5 uppercase tracking-wide">
                    {staf.jabatan}
                  </span>
                </div>
                <p className="text-xs text-muted leading-relaxed border-t border-hairline pt-3 w-full">
                  {staf.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peta Wilayah */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5">
            <MapPin className="text-primary" size={28} />
            <h2 className="text-2xl font-bold tracking-tight text-ink">Peta Wilayah Desa</h2>
          </div>
          <div className="rounded-[6px] border border-hairline bg-white p-4 h-[400px] relative">
            {/* Embed Google Maps */}
            <iframe
              title="Peta Desa Pagongan"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15843.834458897365!2d109.13095318182283!3d-6.895521255554659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6fb86b510cff57%3A0x6e902b489a263cb5!2sPagongan%2C%20Kec.%20Talang%2C%20Kabupaten%20Tegal%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1720216000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[4px]"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
