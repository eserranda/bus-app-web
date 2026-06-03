import { ticketRepository } from "../repositories/ticketRepository"
import { Ticket } from "../types/ticket"

export class TicketService {
  async getTickets(): Promise<Ticket[]> {
    return ticketRepository.getTickets()
  }

  async getUpcomingTickets(): Promise<Ticket[]> {
    return ticketRepository.getTicketsByStatus("upcoming")
  }

  async getCompletedTrips(): Promise<Ticket[]> {
    return ticketRepository.getTicketsByStatus("completed")
  }
}

export const ticketService = new TicketService()

