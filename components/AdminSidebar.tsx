'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { 
  LayoutDashboard, 
  FileText, 
  Newspaper, 
  Image as ImageIcon, 
  Building2, 
  BarChart3, 
  LogOut, 
  Menu, 
  X,
  UserCheck,
  DollarSign,
  AlertTriangle,
  FolderOpen
} from 'lucide-react'

const adminLinks = [
  { href: '/admin', label: 'Ringkasan', icon: <LayoutDashboard size={16} /> },
  { href: '/admin/pengajuan', label: 'Pengajuan Surat', icon: <FileText size={16} /> },
  { href: '/admin/apbdes', label: 'Kelola APBDes', icon: <DollarSign size={16} /> },
  { href: '/admin/ppid', label: 'Kelola PPID', icon: <FolderOpen size={16} /> },
  { href: '/admin/pengaduan', label: 'Kelola Pengaduan', icon: <AlertTriangle size={16} /> },
  { href: '/admin/berita', label: 'Kelola Berita', icon: <Newspaper size={16} /> },
  { href: '/admin/galeri', label: 'Kelola Galeri', icon: <ImageIcon size={16} /> },
  { href: '/admin/profil', label: 'Edit Profil Desa', icon: <Building2 size={16} /> },
  { href: '/admin/statistik', label: 'Edit Statistik', icon: <BarChart3 size={16} /> },
]

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [adminName, setAdminName] = useState('Perangkat Desa')
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    // Get logged in user metadata
    const getUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user?.user_metadata?.nama) {
        setAdminName(user.user_metadata.nama)
      } else if (user?.email) {
        setAdminName(user.email.split('@')[0])
      }
    }
    getUserData()
  }, [])

  // Close sidebar drawer on pathname change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const handleLogout = async () => {
    const confirmLogout = window.confirm('Apakah Anda yakin ingin keluar dari sesi admin?')
    if (confirmLogout) {
      await supabase.auth.signOut()
      router.refresh()
      router.push('/admin/login')
    }
  }

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === '/admin'
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-35 flex h-14 items-center justify-between bg-white px-4 border-b border-hairline md:hidden">
        <div className="flex items-center gap-2.5 font-bold tracking-tight text-ink text-sm">
          <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 20h16v-4H12v-4H8v-4H4v12z" />
          </svg>
          <span className="font-bold text-xs uppercase tracking-wider">Pagongan Admin</span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 rounded-[4px] text-muted hover:text-ink focus:outline-none"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Sidebar Overlay for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-30 bg-ink/10 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar Panel - White with Hairline Border */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white border-r border-hairline text-ink flex flex-col pt-14 md:pt-0 transition-transform duration-200 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header (Desktop only) */}
        <div className="hidden md:flex h-14 items-center gap-2.5 px-6 border-b border-hairline">
          <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 20h16v-4H12v-4H8v-4H4v12z" />
          </svg>
          <div>
            <span className="block text-xs font-extrabold tracking-tight text-ink uppercase">
              Desa Pagongan
            </span>
            <span className="block text-[9px] tracking-wider text-primary uppercase font-bold mt-0.5">
              Portal Admin Layanan
            </span>
          </div>
        </div>

        {/* User Info Card */}
        <div className="p-3.5 mx-4 my-5 rounded-[6px] bg-bg border border-hairline flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-primary/10 text-primary border border-primary/10 flex items-center justify-center">
            <UserCheck size={14} />
          </div>
          <div className="min-w-0">
            <span className="block text-[9px] text-muted font-bold uppercase tracking-wider">LOGGED IN AS</span>
            <span className="block text-xs font-semibold text-ink truncate leading-none mt-1">{adminName}</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 flex flex-col gap-1 overflow-y-auto">
          {adminLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[6px] text-xs font-medium transition-colors duration-100 ${
                isActive(link.href)
                  ? 'text-primary bg-primary/10 font-semibold'
                  : 'text-muted hover:text-ink hover:bg-surface-alt'
              }`}
            >
              <span className={isActive(link.href) ? 'text-primary' : 'text-muted'}>
                {link.icon}
              </span>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-hairline">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[6px] text-xs font-semibold text-danger hover:bg-red-50 hover:border-red-200 border border-transparent transition-colors duration-100 focus:outline-none"
          >
            <LogOut size={16} />
            Keluar Sesi
          </button>
        </div>
      </aside>
    </>
  )
}
