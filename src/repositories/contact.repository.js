import Contact from "../models/contact.model.js";

const createContactRepository = async(name,phone,reason,message) => {
    const newContact = await Contact.create({
        name,
        phone,
        reason,
        message
    });
    return newContact;
};

export {createContactRepository}