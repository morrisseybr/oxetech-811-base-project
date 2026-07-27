import { readDatabase } from "../repository/ticket-repository";

export function getSummary() {

    const database = readDatabase();

    return database.tickets.reduce(
        (summary, ticket) => {
            if (ticket.status === "open") summary.open++;
            if (ticket.status === "in_progress") summary.in_progress++;
            if (ticket.status === "resolved") summary.resolved++;
            if (ticket.status === "closed") summary.closed++;
            if (ticket.priority === "urgent") summary.urgent++;

            return summary;
        },
        {
            open: 0,
            in_progress: 0,
            resolved: 0,
            closed: 0,
            urgent: 0
        }
    );
}