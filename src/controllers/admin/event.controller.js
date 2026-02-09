import { createEventService, getAllEventsService, getEventByIdService } from "../../services/adminServices/event.service.js";
import AppError from "../../utils/appError.js";

const getAllEvents = async (req, res, next) => {
    try {

        const { page, limit, status, isPaid, isActive } = req.query;
        const events = await getAllEventsService({ page, limit, status, isPaid, isActive });

        return res.status(200).json({
            success: true,
            message: 'Events fetched successfully',
            data: events
        })

    } catch (error) {
        next(error)
    }
}

const getEventById = async (req, res, next) => {
    try {

        const { eventId } = req.params;

        if (!eventId) {
            throw new AppError('event id is required', 400);
        }

        const event = await getEventByIdService(eventId);

        if (!event._id) {
            throw new AppError('event not found', 404);
        }

        return res.status(200).json({
            success: true,
            data: event
        })

    } catch (error) {
        next(error)
    }

}

const createEvent = async (req, res, next) => {
    try {

        const { title, description, publisher, agenda, venue, eventDate, isPaid, amount, link } = req.body;
        // console.log('file ', req.file)
        const image = req.file;

        if (!image) {
            throw new AppError('Image is required', 400);
        }

        const event = await createEventService({ image, title, description, publisher, agenda, venue, eventDate, isPaid, amount, link });

        res.status(200).json({
            success: true,
            message: 'Event created successfully',
            data: event?._id
        });

    } catch (error) {
        next(error)
    }
}

const updateEventById = (req, res, next) => {
    try {

        const { eventId } = req.params;

        if (!eventId) {
            throw new AppError('event id is required', 400);
        }



    } catch (error) {
        next(error)
    }
}

const deleteEventById = async (req, res, next) => {

}

export { getAllEvents, getEventById, createEvent, updateEventById, deleteEventById }