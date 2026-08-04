import { Router } from "express";
import { getTicket } from "../service/get-ticket";
import { createTicket } from "../service/create-ticket";
import { listTickets } from "../service/list-ticket";
import { createComment } from "../service/commet-ticket";
import { updateTicket } from "../service/update-ticket";
import { getSummary } from "../service/summary-ticket"


const router = Router();

router.get("/tickets", (request, response) => {

    const tickets = listTickets(request.query);

    response.json(tickets);
});

router.get("/tickets/summary", (_request, response) => {
  
  const summary = getSummary();
  response.json(summary);

});


router.get("/tickets/:id", (request, response) => {

  try {
    const ticket = getTicket(request.params.id);
    response.json(ticket);
  } catch (error: any) {
    if (error.message === "TICKET_NOT_FOUND") {
      response.status(404).json({ message: "Ticket não encontrado" });
    } else {
      response.status(500).json({ message: "Erro interno" });
    }
  }

});

router.post("/tickets", (request, response) => {
  const body = request.body;

  try {

    const ticket = createTicket(body);
    response.status(201).json(ticket);

  } catch (error: any) {

    if (error.message === "INVALID_REQUESTER") {
      response.status(400).json({ message: "Solicitante inválido" });
      return;
    }else if (error.message === "REQUIRED_FIELDS") {
      response.status(400).json({ message: "Campos obrigatórios ausentes" });
      return;
    }else{
        response.status(500).json({ message: "Erro interno" });
    }

  }
});

router.patch("/tickets/:id/status", (request, response) => {

  try {

      const ticket = updateTicket(request.params.id, request.body);
      response.json(ticket);

  } catch (error: any) {

      if (error.message === "NOT_FOUND") {
        response.status(404).json({ message: "Ticket não encontrado" });
      } else if (error.message === "INVALID_STATUS") {
        response.status(400).json({ message: "Status inválido" });
      } else if (error.message === "COMMENT_REQUIRED") {
        response.status(400).json({ message: "Informe um comentário para fechar o chamado" });
      } else {
        response.status(500).json({ message: "Erro interno" });
      }

  }
});

router.post("/tickets/:id/comments", (request, response) => {
  const body = request.body;

  try {

      const comment = createComment(request.params.id, body);
      response.status(201).json(comment);

  } catch (error: any) {

      if (error.message === "TICKET_NOT_FOUND") {
        response.status(404).json({ message: "Ticket não encontrado" });
        return;
      }else if (error.message === "REQUIRED_FIELDS") {
        response.status(400).json({ message: "Campos obrigatórios ausentes" });
        return;
      }else{
        response.status(500).json({ message: "Erro interno" });
      }

  }
});

export default router;