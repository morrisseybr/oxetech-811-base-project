import { readDatabase} from "../repository/ticket-repository";

export function getTicket(ticketId: string){
    const database = readDatabase();
    const ticket = database.tickets.find((item) => item.id === ticketId);

    if (!ticket) {
    throw new Error("TICKET_NOT_FOUND");
    }

    const requester = database.users.find((user) => user.id === ticket.requesterId);
    const assigned = database.users.find((user) => user.id === ticket.assignedToId);
    const comments = database.comments
    .filter((comment) => comment.ticketId === ticket.id)
    .map((comment) => ({
        ...comment,
        author: database.users.find((user) => user.id === comment.authorId),
    }));

    return { ...ticket, requester, assigned, comments };
}