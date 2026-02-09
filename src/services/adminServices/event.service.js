import { createEvent, getAllEvents, getEventById } from "../../repositories/event.repository.js";
import { Single_Image_Upload } from "../fileUploadService/Image_File_Upload.service.js";

const getAllEventsService = async ({ page = 1, limit = 10, status, isPaid, isActive }) => {

    const events = await getAllEvents({ page, limit, status, isPaid, isActive });

    return events;

}

const getEventByIdService = async(id) => {
    const event = getEventById(id);
    return event; 
}

const createEventService = async ({ image, title, description, publisher, agenda, venue, eventDate, isPaid, amount, link }) => {

    const ImageData = await Single_Image_Upload(image, 'event')

    const [day, month, year] = eventDate.split('/');
    const date = new Date(`${year}-${month}-${day}`);

    const event = await createEvent({ image: ImageData, title, description, publisher, agenda, venue, eventDate: date, isPaid, amount, link });

    return event;

}

export { getAllEventsService, createEventService,getEventByIdService }