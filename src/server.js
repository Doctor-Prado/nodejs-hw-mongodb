import express from "express";
import pino from "pino-http";
import cors from "cors";
import 'dotenv/config';

import { getAllContacts, getContactById } from './services/contacts.js';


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

    server.get("/", (req, res) => {
        res.json({
            message: "Hello World!"
        })
    })
    //
    server.get("/contacts", async (req, res) => {
        const contacts = await getAllContacts();
        res.status(200).json({
            data: contacts,
            status: 200,
            message: "Successfully found contacts!",
        });
    })
    //

    server.get("/contacts/:contactId", async (req, res) => {
        const { contactId } = req.params;

        const contact = await getContactById(contactId);
        if (!contact) {
            res.status(404).json({
                message: 'Contact not found'
            });
            return;
        }
        res.status(200).json({
            status: 200,
            message: `Successfully found contact with id ${contactId}!`,
            data: contact
        });
    });
    //

    server.use((req, res, next) => {
        res.status(404).json({
            message: "Not found"
        })
    })

    server.listen(PORT, () => {
        console.log(`server is running on PORT: ${PORT}`);
    })
};