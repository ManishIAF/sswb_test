import mongoose, { Schema, model } from 'mongoose'

const memberSchema = Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        enum: ['Dr', 'Prof', 'Mr', 'Mrs', 'Ms'],
        index: true,
    },
    Name: {
        type: String,
        trim: true,
    },
    address: {
        type: String,
    },
    city: {
        type: String,
    },
    state: {
        type: String,
    },
    country: {
        type: String,
    },
    pinCode: {
        type: String,
    },
    date_of_birth: {
        type: Date,
    },
    qualifying_degree: {
        type: String,
    },
    post_graduate_degree: {
        type: String,
    },
    current_organization: {
        type: String,
    },
    // required_document: {
    //     type: String,
    //     required: true
    // },
    phone: {
        type: Number,
        required: true
    },
    contact_email: {
        type: String,
        required: true,
        trim: true,
        unique: [true, 'member already exist'],
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
    },
    present_appointment: {
        type: String,
    },
    aadhar: {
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
    medical_certificate: {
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
})

const member = mongoose.models.Member || model("Member", memberSchema);

export default member;