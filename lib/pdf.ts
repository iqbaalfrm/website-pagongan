import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
import QRCode from 'qrcode'

interface SuratData {
  id: string
  kode_tiket: string
  jenis_surat: string
  nama: string
  nik: string
  no_kk: string
  alamat: string
  keperluan: string
  tanggal: Date
}

export async function generateSuratPdf(data: SuratData): Promise<Buffer> {
  // 1. Buat PDF Baru
  const pdfDoc = await PDFDocument.create()
  const page = pdfDoc.addPage([595.276, 841.890]) // Ukuran A4 (Lebar x Tinggi dalam poin)
  const { width, height } = page.getSize()

  // 2. Load Fonts
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)
  const helveticaBoldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)

  // 3. Kop Surat (Letterhead)
  page.drawText('PEMERINTAH KABUPATEN TEGAL', {
    x: 50,
    y: height - 60,
    size: 14,
    font: helveticaBoldFont,
    color: rgb(0.1, 0.1, 0.1),
  })
  page.drawText('KECAMATAN TALANG', {
    x: 50,
    y: height - 76,
    size: 12,
    font: helveticaBoldFont,
    color: rgb(0.1, 0.1, 0.1),
  })
  page.drawText('PEMERINTAH DESA PAGONGAN', {
    x: 50,
    y: height - 92,
    size: 16,
    font: helveticaBoldFont,
    color: rgb(0.05, 0.35, 0.2), // Warna Emerald khas desa
  })
  page.drawText('Alamat: Jl. Raya Pagongan No. 12, Talang, Tegal 52193 | Surel: info@desapagongan.id', {
    x: 50,
    y: height - 108,
    size: 8,
    font: helveticaFont,
    color: rgb(0.4, 0.4, 0.4),
  })

  // Garis Pembatas Kop Surat
  page.drawLine({
    start: { x: 50, y: height - 116 },
    end: { x: width - 50, y: height - 116 },
    thickness: 2,
    color: rgb(0.05, 0.35, 0.2),
  })

  // 4. Judul Surat
  const judulSurat = data.jenis_surat.toUpperCase()
  const nomorSurat = `Nomor: 470 / PGN / ${data.kode_tiket.split('-').pop()} / ${data.tanggal.getFullYear()}`
  
  const judulWidth = helveticaBoldFont.widthOfTextAtSize(judulSurat, 13)
  const nomorWidth = helveticaFont.widthOfTextAtSize(nomorSurat, 10)

  page.drawText(judulSurat, {
    x: (width - judulWidth) / 2,
    y: height - 150,
    size: 13,
    font: helveticaBoldFont,
    color: rgb(0.1, 0.1, 0.1),
  })
  
  // Garis bawah judul
  page.drawLine({
    start: { x: (width - judulWidth) / 2, y: height - 154 },
    end: { x: (width - judulWidth) / 2 + judulWidth, y: height - 154 },
    thickness: 1,
    color: rgb(0.1, 0.1, 0.1),
  })

  page.drawText(nomorSurat, {
    x: (width - nomorWidth) / 2,
    y: height - 168,
    size: 10,
    font: helveticaFont,
    color: rgb(0.3, 0.3, 0.3),
  })

  // 5. Paragraf Pengantar
  const pengantar = 'Yang bertanda tangan di bawah ini Kepala Desa Pagongan, Kecamatan Talang, Kabupaten Tegal menerangkan dengan sebenarnya bahwa:'
  const lines = splitText(pengantar, helveticaFont, 10, width - 100)
  let currentY = height - 210

  lines.forEach((line) => {
    page.drawText(line, { x: 50, y: currentY, size: 10, font: helveticaFont, color: rgb(0.15, 0.15, 0.15) })
    currentY -= 16
  })

  // 6. Data Diri Pemohon (Tabular)
  currentY -= 10
  const detailFields = [
    { label: 'Nama Lengkap', value: `: ${data.nama}` },
    { label: 'NIK (No. Kependudukan)', value: `: ${data.nik}` },
    { label: 'Nomor Kartu Keluarga', value: `: ${data.no_kk}` },
    { label: 'Alamat Detail', value: `: ${data.alamat}` },
  ]

  detailFields.forEach((field) => {
    page.drawText(field.label, { x: 70, y: currentY, size: 10, font: helveticaBoldFont, color: rgb(0.2, 0.2, 0.2) })
    page.drawText(field.value, { x: 230, y: currentY, size: 10, font: helveticaFont, color: rgb(0.15, 0.15, 0.15) })
    currentY -= 20
  })

  // 7. Paragraf Isi Keperluan
  currentY -= 10
  const isiSurat = `Orang tersebut di atas adalah benar warga Desa Pagongan yang berkelakuan baik. Surat keterangan ini diterbitkan secara resmi guna keperluan: ${data.keperluan}.`
  const isiLines = splitText(isiSurat, helveticaFont, 10, width - 100)
  
  isiLines.forEach((line) => {
    page.drawText(line, { x: 50, y: currentY, size: 10, font: helveticaFont, color: rgb(0.15, 0.15, 0.15) })
    currentY -= 16
  })

  // Paragraf Penutup
  currentY -= 10
  const penutup = 'Demikian surat keterangan ini kami buat dengan sebenarnya, untuk dapat dipergunakan sebagaimana mestinya.'
  const penutupLines = splitText(penutup, helveticaFont, 10, width - 100)
  
  penutupLines.forEach((line) => {
    page.drawText(line, { x: 50, y: currentY, size: 10, font: helveticaFont, color: rgb(0.15, 0.15, 0.15) })
    currentY -= 16
  })

  // 8. Tanda Tangan & QR Code (Footer Surat)
  currentY -= 40
  
  // QR Code Keaslian (Kiri)
  try {
    const verifikasiUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/verifikasi/${data.id}`
    const qrDataUrl = await QRCode.toDataURL(verifikasiUrl, { margin: 1, width: 100 })
    
    // Convert base64 data url to image
    const qrImageBytes = Buffer.from(qrDataUrl.split(',')[1], 'base64')
    const qrImage = await pdfDoc.embedPng(qrImageBytes)
    
    page.drawImage(qrImage, {
      x: 50,
      y: currentY - 80,
      width: 80,
      height: 80,
    })

    page.drawText('Scan QR Code ini untuk', {
      x: 50,
      y: currentY - 92,
      size: 7,
      font: helveticaFont,
      color: rgb(0.5, 0.5, 0.5),
    })
    page.drawText('verifikasi keaslian surat', {
      x: 50,
      y: currentY - 100,
      size: 7,
      font: helveticaFont,
      color: rgb(0.5, 0.5, 0.5),
    })
  } catch (qrErr) {
    console.error('Gagal menyisipkan QR Code ke PDF:', qrErr)
  }

  // Tanda Tangan Kades (Kanan)
  const tglTeks = `Pagongan, ${data.tanggal.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })}`
  
  page.drawText(tglTeks, {
    x: width - 220,
    y: currentY,
    size: 10,
    font: helveticaFont,
    color: rgb(0.1, 0.1, 0.1),
  })
  page.drawText('Kepala Desa Pagongan', {
    x: width - 220,
    y: currentY - 16,
    size: 10,
    font: helveticaBoldFont,
    color: rgb(0.1, 0.1, 0.1),
  })

  // Nama & Jabatan (Di bawah space TTD)
  page.drawText('H. MOCH. ALI, S.E.', {
    x: width - 220,
    y: currentY - 85,
    size: 10,
    font: helveticaBoldFont,
    color: rgb(0.1, 0.1, 0.1),
  })
  
  page.drawLine({
    start: { x: width - 220, y: currentY - 89 },
    end: { x: width - 80, y: currentY - 89 },
    thickness: 1,
    color: rgb(0.1, 0.1, 0.1),
  })
  
  page.drawText('NIP. 19741005 200604 1 002', {
    x: width - 220,
    y: currentY - 102,
    size: 9,
    font: helveticaFont,
    color: rgb(0.3, 0.3, 0.3),
  })

  // Return buffer
  const pdfBytes = await pdfDoc.save()
  return Buffer.from(pdfBytes)
}

// Helper untuk wrap text manual di pdf-lib
function splitText(text: string, font: any, size: number, maxWidth: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let currentLine = words[0]

  for (let i = 1; i < words.length; i++) {
    const word = words[i]
    const width = font.widthOfTextAtSize(currentLine + ' ' + word, size)
    if (width < maxWidth) {
      currentLine += ' ' + word
    } else {
      lines.push(currentLine)
      currentLine = word
    }
  }
  lines.push(currentLine)
  return lines
}
