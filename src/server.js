import express from "express";
import pino from "pino-http";
import cors from "cors";
import 'dotenv/config';
import router from "./routers/contacts.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFoundHandler } from "./middlewares/notFoundHandler.js";


export const setupServer = () => {
    const server = express();
    const PORT = Number(process.env.PORT) || 3000;

    server.use(pino({
        transport: {
            target: "pino-pretty"
        }
    }))

    server.use(express.json())
    server.use(cors());
    server.use(router)

    server.use(notFoundHandler);

    server.use(errorHandler);

    server.listen(PORT, () => {
        console.log(`server is running on PORT: ${PORT}`);
    })
};