import { generateId } from "../utils/utils";
import { readDatabase, writeDatabase } from "../repository/ticket-repository";
import { TicketComment } from "../types";

export function createComment(ticketId: string, body: any): TicketComment {
    const database = readDatabase();
    const ticket = database.tickets.find((item) => item.id === ticketId);
    
    if (!ticket) {
        throw new Error("TICKET_NOT_FOUND");
    }

    if (!body.message || !body.authorId) {
       throw new Error("REQUIRED_FIELDS");
    }

    const comment = {
        id: generateId("comment"),
        ticketId: ticket.id,
        authorId: body.authorId,
        message: body.message,
        createdAt: new Date().toISOString(),
    };

    database.comments.push(comment);
    ticket.updatedAt = new Date().toISOString();
    writeDatabase(database);

    return comment;
}