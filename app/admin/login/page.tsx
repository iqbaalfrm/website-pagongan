'use client'

import { useState } from 'react'
import { useRouter } from 'next/router' // Wait, in Next.js App Router we MUST use next/navigation!
import { createClient } from '@/lib/supabase/client'
import { Lock, Mail, Landmark, AlertCircle, Loader2 } from 'lucide-react'

// Fix router import for app router
import { useRouter as useAppRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  
  const router = useAppRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg('')

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        // Terjemahkan error bahasa indonesia
        let message = error.message
        if (message === 'Invalid login credentials') {
          message = 'Email atau sandi yang Anda masukkan salah.'
        }
        setErrorMsg(message)
      } else {
        // Sukses masuk, refresh cookies lalu arahkan ke admin dashboard
        router.refresh()
        router.push('/admin')
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Terjadi kesalahan jaringan atau koneksi ke server.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-4 relative">
      <div className="w-full max-w-md bg-white border border-hairline rounded-[6px] p-8 md:p-10 flex flex-col gap-6 relative z-10">
        
        {/* Logo and Greeting */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="h-12 w-12 rounded-[4px] bg-primary text-white flex items-center justify-center font-sans font-bold text-xl">
            P
          </div>
          <div>
            <h1 className="text-xl font-bold font-sans text-ink tracking-tight">Portal Admin Desa Pagongan</h1>
            <span className="text-xs text-muted mt-1 block">Silakan masuk menggunakan akun perangkat desa Anda</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-50 border border-danger/25 text-danger rounded-[6px] text-xs flex items-start gap-2">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-5 text-sm">
          {/* Email input */}
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-ink">Alamat Surel (Email)</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="nama@desapagongan.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-[6px] border border-hairline bg-white text-ink placeholder-zinc-400 focus:outline-none"
              />
              <Mail className="absolute left-3 top-3 text-muted" size={18} />
            </div>
          </div>

          {/* Password input */}
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-ink">Kata Sandi (Password)</label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-[6px] border border-hairline bg-white text-ink placeholder-zinc-400 focus:outline-none"
              />
              <Lock className="absolute left-3 top-3 text-muted" size={18} />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-accent hover:bg-amber-500 text-ink rounded-[6px] font-semibold transition-all flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Membuka Sesi...
              </>
            ) : (
              <>Masuk ke Dashboard</>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
