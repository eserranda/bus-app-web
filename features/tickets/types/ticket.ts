// features/tickets/types/ticket.ts
// Domain types untuk tiket pengguna

export type TicketStatus = "upcoming" | "completed" | "cancelled"

export type Ticket = {
  id: string
  bookingCode: string
  origin: string
  destination: string
  departureDate: string
  passengerCount: number
  status: TicketStatus
}

