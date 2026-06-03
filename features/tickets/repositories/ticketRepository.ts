import { MOCK_TICKETS } from "../data/mockTickets"
import { Ticket, TicketStatus } from "../types/ticket"

export class TicketRepository {
  async getTickets(): Promise<Ticket[]> {
    return Promise.resolve(MOCK_TICKETS)
  }

  async getTicketsByStatus(status: TicketStatus): Promise<Ticket[]> {
    return Promise.resolve(MOCK_TICKETS.filter((ticket) => ticket.status === status))
  }
}

export const ticketRepository = new TicketRepository()

