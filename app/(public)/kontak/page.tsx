import { MapPin, Phone, Mail, Clock, Send, ShieldCheck } from 'lucide-react'

export default function KontakPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-3">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Hubungi Kami</h1>
          <p className="text-sm md:text-base text-emerald-200 max-w-xl mx-auto">
            Butuh bantuan informasi lebih lanjut? Kontak resmi Kantor Pemerintah Desa Pagongan aktif melayani warga.
          </p>
        </div>
      </section>

      {/* Main Grid Info */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Kontak Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                Kantor Pelayanan
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-ink">
                Sekretariat Balai Desa Pagongan
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Kami siap memberikan pelayanan administrasi kependudukan dan umum terbaik secara cepat dan transparan.
              </p>
            </div>

            {/* List Kontak */}
            <div className="flex flex-col gap-6 text-sm">
              <div className="flex items-start gap-4 p-5 rounded-[6px] bg-white border border-hairline">
                <div className="p-3 bg-primary/10 text-primary rounded-[4px] shrink-0">
                  <MapPin size={20} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-ink">Alamat Kantor</span>
                  <span className="text-muted leading-relaxed">
                    Jl. Raya Pagongan No. 12, Pagongan, Kec. Talang, Kab. Tegal, Jawa Tengah 52193
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-[6px] bg-white border border-hairline">
                <div className="p-3 bg-primary/10 text-primary rounded-[4px] shrink-0">
                  <Clock size={20} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-ink">Jam Layanan Operasional</span>
                  <span className="text-muted leading-relaxed">
                    Senin - Kamis: 08:00 - 14:00 WIB<br />
                    Jumat: 08:00 - 11:00 WIB<br />
                    <span className="text-xs text-primary font-bold block mt-1">Sabtu, Minggu & Hari Libur Nasional: Tutup</span>
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-[6px] bg-white border border-hairline">
                <div className="p-3 bg-primary/10 text-primary rounded-[4px] shrink-0">
                  <Phone size={20} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-ink">WhatsApp Pelayanan</span>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline transition-colors"
                  >
                    +62 812-3456-7890 (Staf Pelayanan)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-[6px] bg-white border border-hairline">
                <div className="p-3 bg-primary/10 text-primary rounded-[4px] shrink-0">
                  <Mail size={20} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-ink">Surel Resmi (Email)</span>
                  <a
                    href="mailto:info@desapagongan.id"
                    className="text-primary font-semibold hover:underline transition-colors"
                  >
                    info@desapagongan.id
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-primary block">
              Peta Lokasi Kantor Desa
            </span>
            <div className="rounded-[6px] border border-hairline bg-white p-4 overflow-hidden h-[450px] relative">
              <iframe
                title="Peta Lokasi Desa Pagongan"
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
        </div>
      </section>
    </div>
  )
}
