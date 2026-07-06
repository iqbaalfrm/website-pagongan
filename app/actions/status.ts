'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'

export async function lookupStatus(kodeTiket: string) {
  try {
    if (!kodeTiket || !kodeTiket.trim()) {
      return { success: false, message: 'Harap masukkan kode tiket yang valid.' }
    }

    const supabase = await createClient()
    
    // Panggil fungsi Postgres RPC get_pengajuan_by_kode_tiket
    const { data, error } = await supabase.rpc('get_pengajuan_by_kode_tiket', { 
      kode: kodeTiket.trim().toUpperCase() 
    })

    if (error) {
      console.error('Error RPC status lookup:', error)
      return { success: false, message: 'Gagal melakukan pencarian ke database.' }
    }

    if (!data || data.length === 0) {
      return { 
        success: false, 
        message: 'Kode tiket tidak ditemukan. Periksa kembali penulisan kode Anda.' 
      }
    }

    // RPC mengembalikan array hasil select, ambil index 0
    return { success: true, data: data[0] }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Terjadi kesalahan sistem.' }
  }
}

export async function getDownloadUrl(filePath: string) {
  try {
    if (!filePath) return { success: false, message: 'Path file kosong.' }

    const supabaseAdmin = await createAdminClient()
    
    const { data, error } = await supabaseAdmin.storage
      .from('dokumen_pendukung')
      .createSignedUrl(filePath, 300) // Berlaku selama 5 menit

    if (error) {
      console.error('Error createSignedUrl:', error)
      return { success: false, message: 'Gagal membuat tautan unduh surat.' }
    }

    return { success: true, url: data.signedUrl }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Gagal memproses tautan unduh.' }
  }
}
