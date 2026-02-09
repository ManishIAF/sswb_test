import mongoose, { Schema, model } from "mongoose";

const membershipSchema = new Schema({

  memberId: {
    type: Schema.Types.ObjectId,
    ref: 'Member',
    required: true,
    index: true
  },

  approvalStatus: {
    type: String,
    enum: ['approved', 'pending', 'rejected'],
    default: 'pending',
    index: true
  },

  membershipStatus: {
    type: String,
    enum: ['active', 'in-active', 'deactivated', 'not-a-member'],
    default: 'in-active',
    index: true
  },

  membershipStartDate: {
    type: Date
  },

  membershipEndDate: {
    type: Date
  },

  paymentId: {
    type: Schema.Types.ObjectId,
    ref: 'Payment',
    required: false,
    index: true
  },

  paymentMode: {
    type: String,
    enum: ['online', 'offline']
  },

  lastRenewedAt: Date,

}, { timestamps: true });

const membership = mongoose.models.Membership || model('Membership', membershipSchema)

export default membership;