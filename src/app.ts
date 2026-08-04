import cors from "cors";
import express from "express";
import router from "./routes";
import { Mailer } from "./services/email/EmailService";

const app = express();

export function createApp(p0: { userRepository: unknown; ticketRepository: unknown; commentRepository: unknown; emailService: Mailer; }) {
    app.use(cors());
    app.use(express.json());
    app.use("/api", router);

    app.use((_request, response) => {
      response.status(404).json({
        message: "Rota nao encontrada",
      });
    });
}

export default createApp;
