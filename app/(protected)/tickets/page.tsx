import { ticketService } from "@/features/tickets/services/ticketService"

export default async function DashboardTicketsPage() {
    const tickets = await ticketService.getTickets()

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Tiket Saya</h2>
            <p className="mt-2 text-gray-500">Daftar tiket yang sudah dibeli pengguna.</p>

            <div className="mt-4 space-y-3">
                {tickets.map((ticket) => (
                    <div key={ticket.id} className="rounded-2xl border border-gray-100 p-4">
                        <p className="font-semibold text-gray-900">{ticket.origin} - {ticket.destination}</p>
                        <p className="text-sm text-gray-500">Kode Booking: {ticket.bookingCode}</p>
                        <p className="text-sm text-gray-500">Tanggal Berangkat: {ticket.departureDate}</p>
                        <p className="text-sm text-gray-500">Penumpang: {ticket.passengerCount}</p>
                        <p className="text-sm text-gray-500">Status: {ticket.status}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

