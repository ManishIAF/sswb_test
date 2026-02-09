import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
    {
        image: {
            url: {
                type: String,
                required: true
            },
            key: {
                type: String,
                required: true
            }
        },
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
        // publisher: { type: String, required: true, trim: true },
        agenda: { type: [String], required: true },
        venue: { type: String, required: true, trim: true },
        eventDate: {
            type: Date,
            required: true
        },
        rescheduledDate: {
            type: Date
        },
        status: {
            type: String,
            enum: ['scheduled', 'postponed', 'cancelled', 'completed'],
            default: 'scheduled'
        },
        statusReason: {
            type: String,
            trim: true,
            required: function () {
                return this.status === 'postponed' || this.status === 'cancelled';
            }
        },
        isPaid: { type: Boolean, required: true },
        isActive: { type: Boolean, default: true },
        amount: {
            type: Number,
            required: function () {
                return this.isPaid === true;
            },
            min: 0
        },
        link: { type: String }
    },
    { timestamps: true }
);

const EventModel = mongoose.model('Event', eventSchema);

export default EventModel;