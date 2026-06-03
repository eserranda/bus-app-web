export default function AdminPage() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-brand">Admin</p>
      <h2 className="text-2xl font-bold text-gray-950">Operasional Booking</h2>
      <p className="text-gray-500">Kelola rute, armada bus, dan booking pelanggan dari satu konsol internal.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[20px] bg-[#f4f6f9] p-4"><p className="text-sm text-gray-500">Rute Aktif</p><p className="mt-2 text-2xl font-bold">24</p></div>
        <div className="rounded-[20px] bg-[#f4f6f9] p-4"><p className="text-sm text-gray-500">Bus Siap Jalan</p><p className="mt-2 text-2xl font-bold">18</p></div>
        <div className="rounded-[20px] bg-[#f4f6f9] p-4"><p className="text-sm text-gray-500">Booking Hari Ini</p><p className="mt-2 text-2xl font-bold">132</p></div>
      </div>
    </div>
  )
}

