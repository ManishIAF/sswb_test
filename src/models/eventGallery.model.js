import mongoose from "mongoose";

const eventGallerySchema = new mongoose.Schema(
    {
        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true,
            index: true
        },
        images: [
            {
                url: { type: String, required: true },
                key: { type: String, required: true }
            }
        ]
    },
    { timestamps: true }
);

export default mongoose.model("EventGallery", eventGallerySchema);
