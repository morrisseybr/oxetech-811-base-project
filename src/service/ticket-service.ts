import type { Ticket } from "../core/Ticket";
import type { Database } from "../types/types";

export function filterTickets(tickets: Ticket[], query: any): Ticket[] {
  let result = tickets;

  if (query.status) {
    result = result.filter(ticket => ticket.status === query.status);
  }

  if (query.category) {
    result = result.filter(ticket => ticket.category === query.category);
  }

  if (query.search) {
    const search = String(query.search).toLowerCase();
    result = result.filter(ticket =>
      ticket.title.toLowerCase().includes(search) ||
      ticket.description.toLowerCase().includes(search) ||
      ticket.category.toLowerCase().includes(search)
    );
  }

  return result;
}

export function enrichTickets(tickets: Ticket[], database: Database) {
  return tickets.map(ticket => {
    const requester = database.users.find(user => user.id === ticket.requesterId);
    const assigned = database.users.find(user => user.id === ticket.assignedToId);
    const comments = database.comments.filter(comment => comment.ticketId === ticket.id);

    return {
      ...ticket,
      requester,
      assigned,
      commentsCount: comments.length,
    };
  });
}


