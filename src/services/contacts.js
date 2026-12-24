
import { phoneBookCollection } from '../db/phoneBook.js';

export const getAllContacts = async () => {
    const contacts = await phoneBookCollection.find();
    return contacts;
}

export const getContactById = async (contactId) => {
    const contact = await phoneBookCollection.findById(contactId)
    return contact;
}

export const updateContactPartially = async (contactId, payload, options = {}) => {
    const rawResult = await phoneBookCollection.findOneAndUpdate(
        { _id: contactId },
        payload,
        {
            new: true,
            includeResultMetadata: true,
            ...options,
        },
    );

    if (!rawResult || !rawResult.value) return null;

    return {
        contact: rawResult.value,
        isNew: Boolean(rawResult?.lastErrorObject?.upserted),
    };
};

export const deleteContact = async (contactId) => {
    const contact = await phoneBookCollection.findOneAndDelete({
        _id: contactId,
    });

    return contact;
};

export const createContact = async (payload) => {
    const contact = await phoneBookCollection.create(payload);
    return contact;
}