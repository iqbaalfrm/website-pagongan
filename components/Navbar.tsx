'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/ajukan', label: 'Layanan' },
  { href: '/berita', label: 'Berita' },
  { href: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const pathname = usePathname()
  const supabase = createClient()

  useEffect(() => {
    // Check auth status
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setIsLoggedIn(!!user)
    }
    checkAuth()
  }, [pathname])

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-hairline h-14 flex items-center">
      <div className="w-full px-4 md:px-16 mx-auto flex justify-between items-center max-w-7xl">
        {/* Logo Mark: Flat Geometric Sawah Steps */}
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-ink text-sm">
          <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 20h16v-4H12v-4H8v-4H4v12z" />
          </svg>
          <span>Desa Pagongan</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-medium transition-colors duration-150 ${
                isActive(link.href)
                  ? 'text-ink font-semibold'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Portal Admin CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href={isLoggedIn ? '/admin' : '/admin/login'}
            className="text-xs font-semibold text-muted hover:text-ink transition-colors flex items-center gap-0.5"
          >
            Portal Admin
            <ArrowUpRight size={12} className="opacity-70" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <Link
            href={isLoggedIn ? '/admin' : '/admin/login'}
            className="text-xs font-semibold text-muted hover:text-ink"
          >
            Admin
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 rounded-sm text-muted hover:text-ink focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 top-14 z-45 w-full bg-white border-t border-hairline md:hidden transition-all duration-200 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col p-6 gap-6 bg-white h-auto border-b border-hairline">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-semibold py-1.5 transition-colors ${
                  isActive(link.href) ? 'text-ink border-l-2 border-primary pl-2' : 'text-muted pl-2'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <hr className="border-hairline" />
          <Link
            href={isLoggedIn ? '/admin' : '/admin/login'}
            onClick={() => setIsOpen(false)}
            className="text-sm font-bold text-primary py-1.5 pl-2 flex items-center gap-0.5"
          >
            Portal Admin
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </nav>
  )
}
