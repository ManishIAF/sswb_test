import { createContactRepository } from "../../repositories/contact.repository.js"

const contactService = async (name, phone, reason, message) => {
    const createdContact = await createContactRepository(name, phone, reason, message);
    return createdContact;
}

export { contactService };