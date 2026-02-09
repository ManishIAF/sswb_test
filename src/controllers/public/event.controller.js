import { getAllEventsService, getEventByIdService } from "../../services/adminServices/event.service.js";
import AppError from "../../utils/appError.js";

const getAllEvents = async (req, res, next) => {
    try {

        const { page, limit, status, isPaid } = req.query;

        const events = await getAllEventsService({ page, limit, status, isPaid });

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
            throw new AppError('Event ID is required', 400);
        }

        const event = await getEventByIdService(eventId);

        return res.status(200).json({
            success: true,
            message: 'Event fetched successfully',
            data: event
        });

    } catch (error) {
        next(error)
    }

}

export { getAllEvents, getEventById }