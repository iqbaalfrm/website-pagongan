import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-12 relative overflow-hidden border-t border-[#155231]">
      <div className="w-full px-4 md:px-16 mx-auto max-w-7xl relative z-10 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Logo & Deskripsi */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2.5 font-bold tracking-tight text-white text-sm">
              <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 20h16v-4H12v-4H8v-4H4v12z" />
              </svg>
              <span>Desa Pagongan</span>
            </div>
            <p className="text-white/80 text-xs md:text-sm font-sans leading-relaxed max-w-sm">
              Pemerintah Desa Pagongan, Kecamatan Talang, Kabupaten Tegal. Berkomitmen menghadirkan layanan digital kependudukan yang presisi, mandiri, dan cepat.
            </p>
          </div>

          {/* Jam & Kontak */}
          <div className="md:col-span-4 flex flex-col gap-4 text-xs md:text-sm">
            <span className="font-mono text-accent text-xs font-semibold tracking-wider uppercase">Layanan Kantor</span>
            <div className="flex flex-col gap-1.5 text-white/85">
              <span>Senin - Kamis : 08:00 - 14:00 WIB</span>
              <span>Jumat : 08:00 - 11:00 WIB</span>
              <span>Sabtu - Minggu : Tutup</span>
            </div>
            <div className="flex flex-col gap-1 mt-2 text-white/85">
              <span className="font-semibold text-white">Hubungi Kami via WhatsApp:</span>
              <a 
                href="https://wa.me/6281234567890" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="underline hover:text-accent font-mono transition-colors"
              >
                +62 812-3456-7890
              </a>
            </div>
          </div>

          {/* Navigasi Link */}
          <div className="md:col-span-3 flex flex-col gap-4 text-xs md:text-sm">
            <span className="font-mono text-accent text-xs font-semibold tracking-wider uppercase">Pintasan</span>
            <ul className="flex flex-col gap-2 text-white/80">
              <li><Link className="hover:text-white transition-colors" href="/profil">Profil Desa</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/potensi">Potensi Desa</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/ajukan">Pengajuan Surat</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/cek-status">Lacak Status Surat</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/apb-desa">Transparansi APBDes</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/ppid">Dokumen PPID</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/pengaduan">Pengaduan Warga</Link></li>
              <li><Link className="hover:text-white transition-colors" href="/kontak">Kontak Kami</Link></li>
            </ul>
          </div>
        </div>

        <hr className="border-[#1B5F3A]" />

        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] md:text-xs text-white/60 gap-4">
          <p>© {new Date().getFullYear()} Pemerintah Desa Pagongan. Hak Cipta Dilindungi.</p>
          <div className="flex gap-6">
            <Link className="hover:text-white transition-colors" href="#">Kebijakan Privasi</Link>
            <Link className="hover:text-white transition-colors" href="#">Syarat & Ketentuan</Link>
            <Link className="hover:text-white transition-colors" href="/admin/login">Portal Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
