'use client'

import { useState } from 'react'
import { submitPengajuan } from '@/app/actions/pengajuan'
import { FileText, Upload, Copy, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react'

interface JenisSurat {
  id: string
  nama_jenis: string
  field_tambahan?: any[]
}

interface FormPengajuanProps {
  jenisSuratList: JenisSurat[]
}

export default function FormPengajuan({ jenisSuratList }: FormPengajuanProps) {
  // Form State
  const [jenisSurat, setJenisSurat] = useState('')
  const [nama, setNama] = useState('')
  const [nik, setNik] = useState('')
  const [noKk, setNoKk] = useState('')
  const [alamat, setAlamat] = useState('')
  const [noHp, setNoHp] = useState('')
  const [email, setEmail] = useState('')
  const [keperluan, setKeperluan] = useState('')

  // Files State
  const [ktp, setKtp] = useState<File | null>(null)
  const [kk, setKk] = useState<File | null>(null)
  const [ktpError, setKtpError] = useState('')
  const [kkError, setKkError] = useState('')

  // UI State
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successData, setSuccessData] = useState<{ kodeTiket: string } | null>(null)
  const [copied, setCopied] = useState(false)

  // File change handler with validation (Max 2MB, PDF/JPG/PNG)
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void,
    setError: (err: string) => void
  ) => {
    setError('')
    const file = e.target.files?.[0] || null
    if (!file) {
      setFile(null)
      return
    }

    // Check size
    const maxSize = 2 * 1024 * 1024 // 2MB
    if (file.size > maxSize) {
      setError('Ukuran berkas melebihi batas maksimal 2MB.')
      setFile(null)
      e.target.value = ''
      return
    }

    // Check type
    const validTypes = ['image/jpeg', 'image/png', 'application/pdf']
    if (!validTypes.includes(file.type)) {
      setError('Format berkas tidak valid. Gunakan format JPG, PNG, atau PDF.')
      setFile(null)
      e.target.value = ''
      return
    }

    setFile(file)
  }

  // Convert File to Base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = (error) => reject(error)
    })
  }

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setIsLoading(true)

    try {
      // Validasi NIK & KK
      if (nik.length !== 16 || isNaN(Number(nik))) {
        setErrorMsg('NIK harus berupa 16 digit angka.')
        setIsLoading(false)
        return
      }

      if (noKk.length !== 16 || isNaN(Number(noKk))) {
        setErrorMsg('Nomor KK harus berupa 16 digit angka.')
        setIsLoading(false)
        return
      }

      // Convert files if present
      let ktpBase64 = undefined
      let kkBase64 = undefined

      if (ktp) {
        ktpBase64 = await fileToBase64(ktp)
      }
      if (kk) {
        kkBase64 = await fileToBase64(kk)
      }

      const res = await submitPengajuan(
        {
          jenisSurat,
          nama,
          nik,
          noKk,
          alamat,
          noHp,
          email,
          keperluan,
        },
        ktpBase64,
        ktp?.name,
        kkBase64,
        kk?.name
      )

      if (res.success && res.kodeTiket) {
        setSuccessData({ kodeTiket: res.kodeTiket })
      } else {
        setErrorMsg(res.message || 'Gagal mengirim pengajuan.')
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Terjadi kesalahan jaringan atau sistem.')
    } finally {
      setIsLoading(false)
    }
  }

  // Copy Ticket Code
  const copyToClipboard = () => {
    if (successData) {
      navigator.clipboard.writeText(successData.kodeTiket)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Success Screen
  if (successData) {
    return (
      <div className="bg-white border border-hairline rounded-[6px] p-8 md:p-12 max-w-2xl mx-auto flex flex-col items-center text-center gap-6">
        <div className="h-16 w-16 rounded-[4px] bg-primary/10 flex items-center justify-center text-primary">
          <CheckCircle size={40} />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-sans font-bold text-ink">
            Pengajuan Surat Berhasil!
          </h2>
          <p className="text-sm text-muted max-w-md">
            Data Anda telah tersimpan dan sedang diproses oleh staf pelayanan. Gunakan kode tiket di bawah untuk melacak pengajuan Anda.
          </p>
        </div>

        {/* Ticket Code Area */}
        <div className="w-full bg-surface-alt border border-hairline rounded-[6px] p-6 flex flex-col items-center gap-3 relative overflow-hidden">
          <span className="text-xs font-bold text-primary tracking-widest uppercase">
            KODE TIKET PELAYANAN
          </span>
          <span className="text-3xl md:text-4xl font-extrabold font-mono tracking-wider text-ink">
            {successData.kodeTiket}
          </span>
          <button
            onClick={copyToClipboard}
            className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-ink hover:text-primary transition-colors px-3 py-1.5 rounded-[6px] border border-hairline bg-white hover:bg-surface-alt"
          >
            {copied ? (
              <>Tersalin!</>
            ) : (
              <>
                <Copy size={14} /> Salin Kode
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full mt-4">
          <button
            onClick={() => {
              setSuccessData(null)
              setJenisSurat('')
              setNama('')
              setNik('')
              setNoKk('')
              setAlamat('')
              setNoHp('')
              setEmail('')
              setKeperluan('')
              setKtp(null)
              setKk(null)
            }}
            className="flex-1 py-3.5 rounded-[6px] border border-hairline text-sm font-semibold hover:bg-surface-alt transition-all text-ink"
          >
            Ajukan Surat Lain
          </button>
          <a
            href={`/cek-status?kode=${successData.kodeTiket}`}
            className="flex-1 py-3.5 rounded-[6px] bg-accent hover:bg-amber-500 text-ink text-sm font-semibold flex items-center justify-center transition-all"
          >
            Cek Status Layanan
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white border border-hairline rounded-[6px] p-6 md:p-10 max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <h2 className="text-xl font-bold text-ink flex items-center gap-2 border-b border-hairline pb-4">
          <FileText className="text-primary" />
          Formulir Pengisian Data Diri
        </h2>

        {errorMsg && (
          <div className="p-4 bg-red-50 border border-danger text-danger rounded-[6px] text-sm flex items-center gap-2">
            <AlertCircle size={18} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Jenis Surat */}
          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              Jenis Surat Layanan <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={jenisSurat}
              onChange={(e) => setJenisSurat(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
            >
              <option value="">-- Pilih Jenis Surat --</option>
              {jenisSuratList.map((item) => (
                <option key={item.id} value={item.nama_jenis}>
                  {item.nama_jenis}
                </option>
              ))}
            </select>
          </div>

          {/* Nama Lengkap */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Sesuai KTP"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
            />
          </div>

          {/* NIK */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              NIK (Nomor Induk Kependudukan) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={16}
              placeholder="16 Digit Angka NIK"
              value={nik}
              onChange={(e) => setNik(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
            />
          </div>

          {/* No KK */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              Nomor KK (Kartu Keluarga) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={16}
              placeholder="16 Digit Angka KK"
              value={noKk}
              onChange={(e) => setNoKk(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
            />
          </div>

          {/* No HP */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              No. Handphone / WhatsApp Aktif <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              placeholder="Contoh: 08123456789"
              value={noHp}
              onChange={(e) => setNoHp(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
            />
          </div>

          {/* Email */}
          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              Alamat Surel (Email) <span className="text-muted font-normal">(Opsional)</span>
            </label>
            <input
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none"
            />
          </div>

          {/* Alamat Lengkap */}
          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              Alamat Rumah Lengkap (RT/RW) <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder="Contoh: RT 03 / RW 02, Jalan Melati No. 4"
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none resize-none"
            />
          </div>

          {/* Keperluan */}
          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-sm font-bold text-ink">
              Keperluan / Alasan Pengajuan <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder="Jelaskan secara singkat tujuan pengajuan surat ini..."
              value={keperluan}
              onChange={(e) => setKeperluan(e.target.value)}
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-ink focus:outline-none resize-none"
            />
          </div>

          {/* File Uploads */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-ink">
              Foto KTP Warga <span className="text-red-500">*</span>
            </label>
            <div className="relative border-2 border-dashed border-hairline rounded-[6px] p-4 flex flex-col items-center justify-center hover:bg-surface-alt transition-colors">
              <input
                type="file"
                required
                accept="image/png, image/jpeg, application/pdf"
                onChange={(e) => handleFileChange(e, setKtp, setKtpError)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload className="text-muted mb-2" size={24} />
              <span className="text-xs text-ink font-semibold text-center">
                {ktp ? ktp.name : 'Pilih Foto KTP'}
              </span>
              <span className="text-xxs text-muted mt-1">Maksimal 2MB (JPG, PNG, PDF)</span>
            </div>
            {ktpError && <span className="text-xs text-danger mt-1 font-medium">{ktpError}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-ink">
              Foto Kartu Keluarga (KK) <span className="text-red-500">*</span>
            </label>
            <div className="relative border-2 border-dashed border-hairline rounded-[6px] p-4 flex flex-col items-center justify-center hover:bg-surface-alt transition-colors">
              <input
                type="file"
                required
                accept="image/png, image/jpeg, application/pdf"
                onChange={(e) => handleFileChange(e, setKk, setKkError)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload className="text-muted mb-2" size={24} />
              <span className="text-xs text-ink font-semibold text-center">
                {kk ? kk.name : 'Pilih Foto Kartu Keluarga'}
              </span>
              <span className="text-xxs text-muted mt-1">Maksimal 2MB (JPG, PNG, PDF)</span>
            </div>
            {kkError && <span className="text-xs text-danger mt-1 font-medium">{kkError}</span>}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !!ktpError || !!kkError}
          className="w-full py-4 bg-accent hover:bg-amber-500 text-ink rounded-[6px] text-base font-semibold active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <RefreshCw className="animate-spin" size={18} />
              Memproses Pengajuan...
            </>
          ) : (
            <>Kirim Pengajuan Surat</>
          )}
        </button>
      </form>
    </div>
  )
}
