// models/JobEvent.js
import mongoose from "mongoose";

const jobEventSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    type: {
      type: String,
      enum: ["impression", "click", "apply_started"],
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,          // null when the visitor wasn't logged in at the time of the event
    },
    visitorKey: {
      type: String,
      required: true,         // user._id as a string if logged in, else the vid cookie value
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// speeds up the dashboard aggregation, which matches on jobId
// and groups by type + visitorKey
jobEventSchema.index({ jobId: 1, type: 1, visitorKey: 1 });

export default mongoose.model("JobEvent", jobEventSchema);