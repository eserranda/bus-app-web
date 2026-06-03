import { Ticket } from "../types/ticket"

export const MOCK_TICKETS: Ticket[] = [
  {
    id: "ticket-001",
    bookingCode: "BV-240001",
    origin: "Makassar",
    destination: "Toraja",
    departureDate: "2026-06-02",
    passengerCount: 2,
    status: "upcoming",
  },
  {
    id: "ticket-002",
    bookingCode: "BV-230128",
    origin: "Makassar",
    destination: "Palopo",
    departureDate: "2026-05-12",
    passengerCount: 1,
    status: "completed",
  },
]

