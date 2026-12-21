
import { phoneBookCollection } from '../db/phoneBook.js';

export const getAllContacts = async () => {
    const contacts = await phoneBookCollection.find();
    return contacts;
}

export const getContactById = async (contactId) => {
    const contact = await phoneBookCollection.findById(contactId)
    return contact;
}