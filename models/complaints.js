const mongoose = require("mongoose")


const userComplaintSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxLength: 100
  },
  category: {
    type: String,
    required: true,
    enum: ["plumbing", "electrical", "internet", "furniture", "food", "other"],
  },
  room: {
    type: Number,
    required: true,
    trim: true,
    maxLength: 5
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxLength: 1000
  },
  status: {
    type: String,
    required: true,
    enum: ["open", "in_progress", "resolved"],
    default: "open",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  resolvedAt: {
    type: Date,
    default: null
  }
}, { timestamps: true });

const OVERDUE_MS = 3 * 24 * 60 * 60 * 1000;

userComplaintSchema.virtual("isOverdue").get(function () {
  return this.status !== "resolved" && Date.now() - this.createdAt > OVERDUE_MS;
})

userComplaintSchema.set("toJSON", { virtuals: true });

const complaintModel = mongoose.model("Complaint", userComplaintSchema)

module.exports = complaintModel;