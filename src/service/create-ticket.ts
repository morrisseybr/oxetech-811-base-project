import { generateId, calculatePriority } from "../utils/utils";
import { readDatabase, writeDatabase } from "../repository/ticket-repository";
import { Ticket } from "../types";

export function createTicket(body: any): Ticket | undefined {
    const database = readDatabase();

    if (!body.title || !body.requesterId || !body.description || !body.category) {
        throw new Error("REQUIRED_FIELDS");
    }

    const user = database.users.find((item: { id: any; }) => item.id === body.requesterId);
    if (!user) {
        throw new Error("INVALID_REQUESTER");
    }
  
    const now = new Date().toISOString();
    const ticket: Ticket = {
      id: generateId("ticket"),
      title: body.title,
      description: body.description,
      category: body.category,
      requesterId: body.requesterId,
      assignedToId: body.assignedToId,
      status: "open",
      priority: calculatePriority(body.category, body.description),
      createdAt: now,
      updatedAt: now,
    };
  
    database.tickets.push(ticket);
    writeDatabase(database);
    return ticket;
}