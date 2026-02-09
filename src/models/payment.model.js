import { Schema, model } from "mongoose";

const paymentSchema = new Schema(
    {

        entityId: {
            type: Schema.Types.ObjectId,
            required: true,
            index: true
        },

        email: {
            type: String,
            required: true,
            index: true
        },

        // Order & Amount
        orderId: {
            type: String,
            unique: true,
            index: true
        },

        amount: {
            type: Number,
            required: true
        },

        currency: {
            type: String,
            default: "INR"
        },

        status: {
            type: String,
            enum: ["initiated", "success", "failed", "refunded"],
            default: "initiated",
            index: true
        },

        gatewayTrackingId: String,
        paymentMode: String,

        // Full gateway response (for audit/debug)
        gatewayResponse: {
            type: Schema.Types.Mixed
        }
    },
    { timestamps: true }
);

export default model("Payment", paymentSchema);
