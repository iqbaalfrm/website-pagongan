'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function BentoSearch() {
  const [ticket, setTicket] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ticket.trim()) return
    router.push(`/cek-status?ticket=${encodeURIComponent(ticket.trim().toUpperCase())}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full max-w-lg mt-3">
      <input
        type="text"
        required
        placeholder="Masukkan Kode Tiket Anda (Contoh: PGN-2026-7X3K)"
        value={ticket}
        onChange={(e) => setTicket(e.target.value)}
        className="flex-grow px-3.5 py-2 text-xs font-mono border border-hairline rounded-[6px] bg-white text-ink uppercase tracking-wide placeholder:normal-case focus:border-primary focus:ring-1 focus:ring-primary"
      />
      <button
        type="submit"
        className="px-5 py-2 bg-primary hover:bg-[#155231] text-white font-bold text-xs rounded-[6px] snappy-transition shrink-0"
      >
        Lacak Status
      </button>
    </form>
  )
}
