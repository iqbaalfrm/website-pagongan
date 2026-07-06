'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'

interface PengajuanInput {
  jenisSurat: string
  nama: string
  nik: string
  noKk: string
  alamat: string
  noHp: string
  email?: string
  keperluan: string
}

// Menghasilkan kode tiket acak dengan format PGN-YYYY-XXXX
function generateRandomTicketCode(): string {
  const year = new Date().getFullYear()
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // Tanpa karakter yang membingungkan seperti O, 0, I, 1
  let code = ''
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `PGN-${year}-${code}`
}

export async function submitPengajuan(
  input: PengajuanInput,
  ktpBase64?: string,
  ktpFilename?: string,
  kkBase64?: string,
  kkFilename?: string
) {
  try {
    // 1. Validasi Input Dasar
    if (!input.jenisSurat || !input.nama || !input.nik || !input.noKk || !input.alamat || !input.noHp || !input.keperluan) {
      return { success: false, message: 'Harap isi semua kolom wajib.' }
    }

    if (input.nik.length !== 16 || isNaN(Number(input.nik))) {
      return { success: false, message: 'NIK harus terdiri dari 16 digit angka.' }
    }

    if (input.noKk.length !== 16 || isNaN(Number(input.noKk))) {
      return { success: false, message: 'Nomor KK harus terdiri dari 16 digit angka.' }
    }

    const supabase = await createClient()
    const supabaseAdmin = await createAdminClient() // Digunakan untuk upload berkas atau check keunikan aman

    // 2. Generate & Cek Keunikan Kode Tiket
    let kodeTiket = ''
    let isUnique = false
    let attempts = 0
    
    while (!isUnique && attempts < 10) {
      kodeTiket = generateRandomTicketCode()
      const { data } = await supabaseAdmin
        .from('pengajuan_surat')
        .select('id')
        .eq('kode_tiket', kodeTiket)
        .maybeSingle()
      
      if (!data) {
        isUnique = true
      }
      attempts++
    }

    if (!isUnique) {
      return { success: false, message: 'Gagal membuat kode tiket unik. Silakan coba kembali.' }
    }

    // 3. Upload Dokumen Pendukung ke Supabase Storage (Jika ada)
    const dokumenPaths: string[] = []

    // Helper upload berkas base64
    const uploadFile = async (base64Str: string, originalName: string, prefix: string) => {
      const extension = originalName.split('.').pop()
      const fileName = `${prefix}-${Date.now()}-${Math.random().toString(36).substring(7)}.${extension}`
      const path = `pengajuan/${kodeTiket}/${fileName}`

      // Convert base64 to buffer
      const base64Data = base64Str.replace(/^data:.*?;base64,/, '')
      const fileBuffer = Buffer.from(base64Data, 'base64')

      const { data, error } = await supabaseAdmin.storage
        .from('dokumen_pendukung')
        .upload(path, fileBuffer, {
          contentType: `image/${extension === 'pdf' ? 'pdf' : extension}`,
          cacheControl: '3600',
          upsert: false
        })

      if (error) {
        console.error(`Gagal upload ${prefix}:`, error)
        throw new Error(`Gagal mengunggah berkas ${prefix}.`)
      }
      return data.path
    }

    // Jalankan upload berkas
    if (ktpBase64 && ktpFilename) {
      const ktpPath = await uploadFile(ktpBase64, ktpFilename, 'KTP')
      dokumenPaths.push(ktpPath)
    }
    if (kkBase64 && kkFilename) {
      const kkPath = await uploadFile(kkBase64, kkFilename, 'KK')
      dokumenPaths.push(kkPath)
    }

    // 4. Masukkan Data ke Database
    const { data: newPengajuan, error: dbError } = await supabase
      .from('pengajuan_surat')
      .insert({
        kode_tiket: kodeTiket,
        jenis_surat: input.jenisSurat,
        nama: input.nama,
        nik: input.nik,
        no_kk: input.noKk,
        alamat: input.alamat,
        no_hp: input.noHp,
        email: input.email || null,
        keperluan: input.keperluan,
        dokumen_pendukung: dokumenPaths,
        status: 'Diajukan'
      })
      .select('id')
      .single()

    if (dbError) {
      console.error('Error DB Insertion:', dbError)
      return { success: false, message: 'Gagal memproses pendaftaran pengajuan ke database.' }
    }

    // 5. Tulis Log Notifikasi (Simulasi WA Gateway)
    const pesanWa = `Halo ${input.nama},\n\nPengajuan surat Anda (${input.jenisSurat}) telah diterima di sistem Desa Pagongan.\n\nKODE TIKET Anda: *${kodeTiket}*\n\nSimpan kode tiket ini untuk mengecek status pelayanan Anda di halaman Cek Status website resmi Desa Pagongan.\n\nTerima kasih.`
    
    await supabaseAdmin
      .from('notifikasi_log')
      .insert({
        pengajuan_id: newPengajuan.id,
        no_hp: input.noHp,
        pesan: pesanWa,
        status_kirim: 'Sent' // MVP disimulasikan sukses terkirim
      })

    return { 
      success: true, 
      kodeTiket, 
      message: 'Pengajuan berhasil dikirim! Silakan simpan Kode Tiket Anda.' 
    }
  } catch (err: any) {
    console.error('Unhandled action error:', err)
    return { success: false, message: err.message || 'Terjadi kesalahan sistem.' }
  }
}
