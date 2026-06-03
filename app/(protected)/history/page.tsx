import { ticketService } from "@/features/tickets/services/ticketService"

export default async function DashboardHistoryPage() {
    const history = await ticketService.getCompletedTrips()

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Riwayat Perjalanan</h2>
            <p className="mt-2 text-gray-500">Perjalanan yang sudah selesai.</p>

            <div className="mt-4 space-y-3">
                {history.map((trip) => (
                    <div key={trip.id} className="rounded-2xl border border-gray-100 p-4">
                        <p className="font-semibold text-gray-900">{trip.origin} - {trip.destination}</p>
                        <p className="text-sm text-gray-500">Tanggal Berangkat: {trip.departureDate}</p>
                        <p className="text-sm text-gray-500">Kode Booking: {trip.bookingCode}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

