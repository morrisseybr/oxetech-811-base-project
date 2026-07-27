import { enrichTickets, filterTickets} from "../service/ticket-service";
import { readDatabase} from "../repository/ticket-repository";

export function getTickets(query?: any){
    const database = readDatabase();
    let tickets = filterTickets(database.tickets, query);
    const result = enrichTickets(tickets, database);
    return result;
}