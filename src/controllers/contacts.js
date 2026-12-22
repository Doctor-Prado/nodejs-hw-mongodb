import { getAllContacts, getContactById } from '../services/contacts.js';
import createHttpError from "http-errors"

export const getAllContactsController = async (req, res) => {
    const contact = await getAllContacts();
    res.status(200).json({
        data: contact
    })
}

export const getContactByIdController = async (req, res) => {
    const { contactId } = req.params;
    const contact = await getContactById(contactId);

    if (!contact) {
        throw createHttpError(404, 'Contact not found');
    }
    res.status(200).json({
        data: contact,
    });
}