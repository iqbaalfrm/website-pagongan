'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'

interface PengaduanInput {
  nama: string
  noHp: string
  isiPengaduan: string
}

// Menghasilkan kode tiket pengaduan acak dengan format PGD-YYYY-XXXX
function generateComplaintTicketCode(): string {
  const year = new Date().getFullYear()
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `PGD-${year}-${code}`
}

export async function submitPengaduan(input: PengaduanInput) {
  try {
    if (!input.nama || !input.noHp || !input.isiPengaduan) {
      return { success: false, message: 'Harap lengkapi semua kolom wajib.' }
    }

    const supabase = await createClient()
    const supabaseAdmin = await createAdminClient()

    // Cek Keunikan Kode Tiket Pengaduan
    let kodeTiket = ''
    let isUnique = false
    let attempts = 0

    while (!isUnique && attempts < 10) {
      kodeTiket = generateComplaintTicketCode()
      const { data } = await supabaseAdmin
        .from('pengaduan')
        .select('id')
        .eq('kode_tiket', kodeTiket)
        .maybeSingle()

      if (!data) {
        isUnique = true
      }
      attempts++
    }

    if (!isUnique) {
      return { success: false, message: 'Gagal men-generate kode tiket unik. Silakan coba kembali.' }
    }

    // Insert pengaduan
    const { data: newPengaduan, error } = await supabase
      .from('pengaduan')
      .insert({
        kode_tiket: kodeTiket,
        nama: input.nama,
        no_hp: input.noHp,
        isi_pengaduan: input.isiPengaduan,
        status: 'Diajukan'
      })
      .select('id')
      .single()

    if (error) {
      console.error('Error insert pengaduan:', error)
      return { success: false, message: 'Gagal mendaftarkan laporan pengaduan.' }
    }

    // Tulis notifikasi WA simulasi log
    const pesanWa = `Halo ${input.nama},\n\nLaporan pengaduan warga Anda telah diterima di sistem Desa Pagongan.\n\nKODE TIKET Pengaduan: *${kodeTiket}*\n\nSimpan kode tiket ini untuk memantau status respon pelayanan laporan Anda di portal Desa Pagongan.\n\nTerima kasih.`
    
    await supabaseAdmin
      .from('notifikasi_log')
      .insert({
        pengajuan_id: null, // Relasi kosong untuk pengaduan
        no_hp: input.noHp,
        pesan: pesanWa,
        status_kirim: 'Sent'
      })

    return {
      success: true,
      kodeTiket,
      message: 'Laporan pengaduan berhasil dikirim! Catat kode tiket Anda untuk pelacakan.'
    }
  } catch (err: any) {
    console.error('Unhandled complaint submission error:', err)
    return { success: false, message: err.message || 'Terjadi kesalahan sistem.' }
  }
}

// Pencarian Pengaduan via RPC Aman
export async function lookupPengaduan(kodeTiket: string) {
  try {
    if (!kodeTiket) {
      return { success: false, message: 'Kode tiket tidak boleh kosong.' }
    }

    const supabase = await createClient()
    const { data, error } = await supabase.rpc('get_pengaduan_by_kode_tiket', {
      kode: kodeTiket.trim().toUpperCase()
    })

    if (error) {
      console.error('Error RPC lookup pengaduan:', error)
      return { success: false, message: 'Layanan pencarian error.' }
    }

    if (!data || data.length === 0) {
      return { success: false, message: 'Kode tiket pengaduan tidak ditemukan.' }
    }

    return { success: true, data: data[0] }
  } catch (err: any) {
    console.error('Unhandled lookup error:', err)
    return { success: false, message: 'Terjadi kesalahan sistem.' }
  }
}
