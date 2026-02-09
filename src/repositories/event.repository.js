import EventModel from "../models/event.model.js";

// get all events data with filter and pagination

const getAllEvents = async ({
    page = 1,
    limit = 10,
    status,
    isPaid,
    isActive,
} = {}) => {

    const query = {};

    // Status filter
    if (status) {
        query.status = status;
    }

    if (isActive) {
        query.isActive = isActive;
    }

    // Paid / Free filter
    if (isPaid) {
        query.isPaid = isPaid;
    }

    const skip = (page - 1) * limit;

    const [events, total] = await Promise.all([
        EventModel.find(query)
            .sort({ eventDate: 1 }) // upcoming first
            .skip(skip)
            .limit(limit),
        EventModel.countDocuments(query)
    ]);

    return {
        data: events,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    };
};

const getEventById = async (eventId) => {

    const event = await EventModel.findById(eventId);
    return event;
}

const createEvent = async (eventData) => {
    const event = await EventModel.create(eventData);
    return event;
}

const updateEventById = async (eventId, updateData) => {
    const event = await EventModel.findByIdAndUpdate(eventId, updateData, { new: true });
    return event;
}

const deleteEventById = async (eventId) => {
    const event = await EventModel.findByIdAndDelete(eventId);
    return event;
}


export { getAllEvents, getEventById, createEvent, updateEventById, deleteEventById }
