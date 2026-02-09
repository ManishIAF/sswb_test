import EventGalleryModel from "../models/eventGallery.model.js";

const createEventGallery = async (eventGalleryData) => {
    const eventGallery = await EventGalleryModel.create(eventGalleryData);
    return eventGallery;
}

const getEventGalleryByEventId = async (eventId) => {
    const eventGallery = await EventGalleryModel.findOne({ eventId });
    return eventGallery;
}

const updateEventGalleryByEventId = async (eventId, updateData) => {
    const eventGallery = await EventGalleryModel.findOneAndUpdate({ eventId }, updateData, { new: true });
    return eventGallery;
}

const deleteEventGalleryByEventId = async (eventId) => {
    const eventGallery = await EventGalleryModel.findOneAndDelete({ eventId });
    return eventGallery;
}

export { createEventGallery, getEventGalleryByEventId, updateEventGalleryByEventId, deleteEventGalleryByEventId }
