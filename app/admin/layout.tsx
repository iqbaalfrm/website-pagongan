import AdminSidebar from '@/components/AdminSidebar'

export const metadata = {
  title: 'Dashboard Admin - Desa Pagongan',
  description: 'Portal Pengelolaan Data Pelayanan Surat dan Berita Desa Pagongan.',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-bg flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-64 pt-16 md:pt-0">
        <main className="flex-1 p-6 md:p-10">
          {children}
        </main>
      </div>
    </div>
  )
}
