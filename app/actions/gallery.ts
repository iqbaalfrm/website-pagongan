'use server'

import { createClient } from '@/lib/supabase/server'

export async function createGaleri(data: {
  judul: string
  file_media: string
}) {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from('galeri')
      .insert({
        judul: data.judul,
        file_media: data.file_media,
        tanggal_upload: new Date().toISOString()
      })

    if (error) {
      console.error('Error insert galeri:', error)
      return { success: false, message: 'Gagal menambahkan galeri ke database.' }
    }

    return { success: true, message: 'Dokumentasi foto berhasil ditambahkan.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Terjadi kesalahan sistem.' }
  }
}

export async function deleteGaleri(id: string) {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from('galeri')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error delete galeri:', error)
      return { success: false, message: 'Gagal menghapus galeri.' }
    }

    return { success: true, message: 'Foto berhasil dihapus.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Terjadi kesalahan sistem.' }
  }
}
