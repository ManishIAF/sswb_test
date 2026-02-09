import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    identifier: {
      type: String, // email or phone
      required: true,
      index: true
    },

    otp: {
      type: String,
      required: true
    },

    expiresAt: {
      type: Date,
      default:Date.now,
      required: true,
      index: { expires: '1m' } // TTL index
    },

    attempts: {
      type: Number,
      default: 0
    },

    requestCount: {
      type: Number,
      default: 1
    },

    blockedUntil: {
      type: Date,
      default: null
    }

  },
  { timestamps: true }
);

export default mongoose.model("OTP", otpSchema);
