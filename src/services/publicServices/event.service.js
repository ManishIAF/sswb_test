import { createEvent, getAllEvents, getEventById } from "../../repositories/event.repository.js";

const getAllEventsService = async ({ page = 1, limit = 10, status, isPaid }) => {
    const isActive = true;
    const events = await getAllEvents({ page, limit, status, isPaid, isActive });

    return events;

}

const getEventByIdService = async(id) => {
    const event = await getEventById(id);
    return event; 
}


export { getAllEventsService, getEventByIdService }