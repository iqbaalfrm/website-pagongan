'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { generateSuratPdf } from '@/lib/pdf'

// 1. Tandai Pengajuan Sedang Diproses
export async function markAsProcessing(id: string) {
  try {
    const supabase = await createClient()
    const supabaseAdmin = await createAdminClient()

    // Ambil data pengajuan terlebih dahulu untuk dapet no_hp & nama
    const { data: pengajuan, error: fetchErr } = await supabaseAdmin
      .from('pengajuan_surat')
      .select('kode_tiket, nama, no_hp, jenis_surat')
      .eq('id', id)
      .single()

    if (fetchErr || !pengajuan) {
      return { success: false, message: 'Data pengajuan tidak ditemukan.' }
    }

    // Update status
    const { error: updateErr } = await supabase
      .from('pengajuan_surat')
      .update({
        status: 'Diproses',
        tanggal_diproses: new Date().toISOString()
      })
      .eq('id', id)

    if (updateErr) {
      console.error(updateErr)
      return { success: false, message: 'Gagal memperbarui status.' }
    }

    // Tulis notifikasi WA
    const pesanWa = `Halo ${pengajuan.nama},\n\nPengajuan surat Anda (${pengajuan.jenis_surat}) dengan KODE TIKET *${pengajuan.kode_tiket}* saat ini SEDANG DIPROSES oleh staf pelayanan Balai Desa Pagongan.\n\nKami akan mengabari Anda kembali jika dokumen telah siap. Terima kasih.`
    
    await supabaseAdmin
      .from('notifikasi_log')
      .insert({
        pengajuan_id: id,
        no_hp: pengajuan.no_hp,
        pesan: pesanWa,
        status_kirim: 'Sent'
      })

    return { success: true, message: 'Status berhasil diperbarui menjadi Diproses.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: err.message || 'Terjadi kesalahan sistem.' }
  }
}

// 2. Tolak Pengajuan Surat
export async function rejectPengajuan(id: string, alasan: string) {
  try {
    if (!alasan || !alasan.trim()) {
      return { success: false, message: 'Alasan penolakan harus diisi.' }
    }

    const supabase = await createClient()
    const supabaseAdmin = await createAdminClient()

    // Ambil data pengajuan
    const { data: pengajuan, error: fetchErr } = await supabaseAdmin
      .from('pengajuan_surat')
      .select('kode_tiket, nama, no_hp, jenis_surat')
      .eq('id', id)
      .single()

    if (fetchErr || !pengajuan) {
      return { success: false, message: 'Data pengajuan tidak ditemukan.' }
    }

    // Update status
    const { error: updateErr } = await supabase
      .from('pengajuan_surat')
      .update({
        status: 'Ditolak',
        catatan_admin: alasan.trim(),
        tanggal_diproses: new Date().toISOString()
      })
      .eq('id', id)

    if (updateErr) {
      console.error(updateErr)
      return { success: false, message: 'Gagal memperbarui status.' }
    }

    // Tulis notifikasi WA
    const pesanWa = `Halo ${pengajuan.nama},\n\nMohon maaf, pengajuan surat Anda (${pengajuan.jenis_surat}) dengan KODE TIKET *${pengajuan.kode_tiket}* DITOLAK oleh petugas.\n\nAlasan penolakan: *${alasan.trim()}*\n\nSilakan ajukan kembali dengan memperbaiki berkas/data yang diperlukan. Terima kasih.`
    
    await supabaseAdmin
      .from('notifikasi_log')
      .insert({
        pengajuan_id: id,
        no_hp: pengajuan.no_hp,
        pesan: pesanWa,
        status_kirim: 'Sent'
      })

    return { success: true, message: 'Pengajuan berhasil ditolak.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: err.message || 'Terjadi kesalahan sistem.' }
  }
}

// 3. Setujui Pengajuan & Generate PDF Surat
export async function approvePengajuan(id: string) {
  try {
    const supabase = await createClient()
    const supabaseAdmin = await createAdminClient()

    // Ambil seluruh data pengajuan
    const { data: p, error: fetchErr } = await supabaseAdmin
      .from('pengajuan_surat')
      .select('*')
      .eq('id', id)
      .single()

    if (fetchErr || !p) {
      return { success: false, message: 'Data pengajuan tidak ditemukan.' }
    }

    // Generate PDF menggunakan helper
    const pdfBuffer = await generateSuratPdf({
      id: p.id,
      kode_tiket: p.kode_tiket,
      jenis_surat: p.jenis_surat,
      nama: p.nama,
      nik: p.nik,
      no_kk: p.no_kk,
      alamat: p.alamat,
      keperluan: p.keperluan,
      tanggal: new Date(),
    })

    // Upload PDF ke Supabase Storage (Private)
    const filePath = `surat_keluar/${p.kode_tiket}/surat_${p.id}.pdf`
    
    const { error: uploadErr } = await supabaseAdmin.storage
      .from('dokumen_pendukung')
      .upload(filePath, pdfBuffer, {
        contentType: 'application/pdf',
        cacheControl: '3600',
        upsert: true
      })

    if (uploadErr) {
      console.error('Error upload PDF:', uploadErr)
      return { success: false, message: 'Gagal mengunggah PDF surat ke storage.' }
    }

    // Update status pengajuan
    const { error: updateErr } = await supabase
      .from('pengajuan_surat')
      .update({
        status: 'Disetujui',
        file_surat_url: filePath,
        tanggal_diproses: new Date().toISOString()
      })
      .eq('id', id)

    if (updateErr) {
      console.error('Error DB update:', updateErr)
      return { success: false, message: 'Gagal mengupdate database.' }
    }

    // Tulis notifikasi WA
    const pesanWa = `Halo ${p.nama},\n\nSelamat! Pengajuan surat Anda (${p.jenis_surat}) dengan KODE TIKET *${p.kode_tiket}* TELAH DISETUJUI dan diterbitkan.\n\nSilakan unduh dokumen PDF surat keterangan Anda di website resmi Desa Pagongan bagian Cek Status menggunakan kode tiket tersebut.\n\nTerima kasih.`
    
    await supabaseAdmin
      .from('notifikasi_log')
      .insert({
        pengajuan_id: id,
        no_hp: p.no_hp,
        pesan: pesanWa,
        status_kirim: 'Sent'
      })

    return { success: true, message: 'Pengajuan disetujui, surat PDF berhasil diterbitkan.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: err.message || 'Terjadi kesalahan sistem.' }
  }
}

export async function updateStatistik(data: {
  jumlah_penduduk: number
  jumlah_kk: number
  jumlah_rt: number
  jumlah_rw: number
}) {
  try {
    const supabase = await createClient()
    
    // Ambil baris statistik pertama
    const { data: firstRow } = await supabase
      .from('statistik_desa')
      .select('id')
      .limit(1)
      .maybeSingle()

    let res
    if (firstRow) {
      res = await supabase
        .from('statistik_desa')
        .update({
          jumlah_penduduk: data.jumlah_penduduk,
          jumlah_kk: data.jumlah_kk,
          jumlah_rt: data.jumlah_rt,
          jumlah_rw: data.jumlah_rw,
          updated_at: new Date().toISOString()
        })
        .eq('id', firstRow.id)
    } else {
      res = await supabase
        .from('statistik_desa')
        .insert({
          jumlah_penduduk: data.jumlah_penduduk,
          jumlah_kk: data.jumlah_kk,
          jumlah_rt: data.jumlah_rt,
          jumlah_rw: data.jumlah_rw
        })
    }

    if (res.error) {
      console.error(res.error)
      return { success: false, message: 'Gagal menyimpan data statistik ke database.' }
    }

    return { success: true, message: 'Statistik desa berhasil diperbarui.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Terjadi kesalahan sistem.' }
  }
}

// 5. Dapatkan signed URL untuk dokumen pendukung
export async function getSignedDocumentUrls(paths: string[]) {
  try {
    const supabaseAdmin = await createAdminClient()
    const urls = await Promise.all(
      paths.map(async (path: string) => {
        const { data: signedData } = await supabaseAdmin.storage
          .from('dokumen_pendukung')
          .createSignedUrl(path, 900) // valid 15 menit
        
        return {
          name: path.split('/').pop() || 'Dokumen',
          url: signedData?.signedUrl || '#'
        }
      })
    )
    return { success: true, urls }
  } catch (error: any) {
    console.error('Error generating signed URLs:', error)
    return { success: false, message: 'Gagal membuat signed URL.' }
  }
}

// 6. Ambil detail pengajuan beserta dokumen bertanda tangan
export async function getSubmissionDetail(id: string) {
  try {
    const supabaseAdmin = await createAdminClient()
    const { data, error } = await supabaseAdmin
      .from('pengajuan_surat')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error || !data) {
      return { success: false, message: 'Detail pengajuan tidak ditemukan.' }
    }
    
    let signedDocs: { name: string; url: string }[] = []
    if (data.dokumen_pendukung && data.dokumen_pendukung.length > 0) {
      const urlsRes = await getSignedDocumentUrls(data.dokumen_pendukung)
      if (urlsRes.success && urlsRes.urls) {
        signedDocs = urlsRes.urls
      }
    }

    return { success: true, data, signedDocs }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Gagal mengambil detail.' }
  }
}
