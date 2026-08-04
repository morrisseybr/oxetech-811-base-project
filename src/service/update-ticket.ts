import { readDatabase } from "../repository/ticket-repository";
import { generateId} from "../utils/utils";
import { writeDatabase } from "../repository/ticket-repository";
import type { Ticket, TicketStatus } from "../core/Ticket";

export function updateTicket(ticketId: string, body: { status: TicketStatus; authorId?: string; comment?: string }): Ticket {
    const database = readDatabase();

    const { status, authorId, comment } = body;

    const ticket = database.tickets.find(item => item.id === ticketId);
    if (!ticket) throw new Error("NOT_FOUND");

    const allowedStatuses: TicketStatus[] = ["open", "in_progress", "resolved", "closed"];
    if (!allowedStatuses.includes(status)) throw new Error("INVALID_STATUS");

    if (status === "closed" && !comment) throw new Error("COMMENT_REQUIRED");

    ticket.status = status;
    ticket.updatedAt = new Date().toISOString();

    if (comment) {
        database.comments.push({
            id: generateId("comment"),
            ticketId: ticket.id,
            authorId: authorId || ticket.requesterId,
            message: comment,
            createdAt: new Date().toISOString(),
        });
    }

    writeDatabase(database);
    return ticket;

}