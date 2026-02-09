import mongoose from "mongoose";

const newsSchema = new mongoose.Schema({
    image: {
        key: {
            type: String,
            required: true,
            trim: true
        },
        url: {
            type: String,
            required: true,
            trim: true
        }
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    publisher: {
        type: String,
        required: true
    },
    // category: {
    //     type: String,
    //     required: true
    // },
    link: {
        type: String,
        // required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
})

const NewsModel = mongoose.model('News', newsSchema);

export default NewsModel;