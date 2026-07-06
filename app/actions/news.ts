'use server'

import { createClient } from '@/lib/supabase/server'

export async function createBerita(data: {
  judul: string
  isi: string
  kategori: string
  gambar?: string
  penulis: string
}) {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from('berita')
      .insert({
        judul: data.judul,
        isi: data.isi,
        kategori: data.kategori,
        gambar: data.gambar || null,
        penulis: data.penulis,
        tanggal_publish: new Date().toISOString()
      })

    if (error) {
      console.error('Error insert berita:', error)
      return { success: false, message: 'Gagal menambahkan berita ke database.' }
    }

    return { success: true, message: 'Berita baru berhasil diterbitkan.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Terjadi kesalahan sistem.' }
  }
}

export async function deleteBerita(id: string) {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from('berita')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error delete berita:', error)
      return { success: false, message: 'Gagal menghapus berita.' }
    }

    return { success: true, message: 'Berita berhasil dihapus.' }
  } catch (err: any) {
    console.error(err)
    return { success: false, message: 'Terjadi kesalahan sistem.' }
  }
}
