import { Sparkles, Hammer, ShoppingBag, Sprout } from 'lucide-react'

export default function PotensiPage() {
  const potensiList = [
    {
      kategori: 'Industri Logam',
      judul: 'Kerajinan Pengecoran Logam & Pengelasan',
      deskripsi: 'Desa Pagongan memiliki puluhan unit usaha mikro pengecoran logam dan bengkel las terali, pintu pagar, serta aksesoris otomotif. Hasil produk logam lokal ini telah dipasarkan ke berbagai wilayah di Indonesia hingga ke luar pulau Jawa.',
      icon: <Hammer className="h-6 w-6 text-primary" />
    },
    {
      kategori: 'Kuliner',
      judul: 'Sentra Pembuatan Pilus & Camilan Tradisional',
      deskripsi: 'Kabupaten Tegal terkenal dengan pilusnya, dan beberapa warga Desa Pagongan menjadi produsen pilus kletuk yang renyah dan gurih. Selain itu, terdapat industri rumahan pembuatan tempe, keripik pisang, dan jajanan pasar.',
      icon: <ShoppingBag className="h-6 w-6 text-primary" />
    },
    {
      kategori: 'Pertanian & Hortikultura',
      judul: 'Budidaya Pertanian Padi & Buah Melon',
      deskripsi: 'Dengan wilayah geografis subur, sebagian lahan pertanian Desa Pagongan dialokasikan untuk penanaman padi varietas unggul dan budidaya melon hidroponik. Sistem irigasi modern turut mendongkrak hasil panen tahunan petani lokal.',
      icon: <Sprout className="h-6 w-6 text-primary" />
    }
  ]

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Potensi Desa Pagongan</h1>
          <p className="text-sm md:text-base text-emerald-200 max-w-xl mx-auto">
            Mengeksplorasi ragam keunggulan perekonomian mandiri warga Desa Pagongan di bidang UMKM, industri kreatif logam, dan sektor agraria.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col gap-3 max-w-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary" size={20} />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Sektor Unggulan</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
              Pilar Ekonomi Kreatif Masyarakat Desa
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Masyarakat Pagongan aktif bergerak di industri rumahan mandiri yang menopang ketahanan ekonomi keluarga secara mandiri dan berkelanjutan.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {potensiList.map((potensi, index) => (
              <div
                key={index}
                className="p-8 rounded-[6px] bg-white border border-hairline flex flex-col gap-4 transition-colors hover:bg-surface-alt"
              >
                <div className="p-3.5 rounded-[4px] bg-primary/10 w-fit">
                  {potensi.icon}
                </div>
                <div>
                  <span className="block text-xs font-bold text-primary uppercase tracking-wider mb-1">
                    {potensi.kategori}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-ink leading-snug">
                    {potensi.judul}
                  </h3>
                </div>
                <p className="text-sm text-muted leading-relaxed mt-1">
                  {potensi.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
