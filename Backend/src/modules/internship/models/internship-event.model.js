import mongoose from "mongoose";

export const INTERNSHIP_EVENT_TYPES = Object.freeze([
  "impression",
  "click",
  "apply_started",
]);

const internshipEventSchema = new mongoose.Schema(
  {
    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
    },

    type: {
      type: String,
      enum: INTERNSHIP_EVENT_TYPES,
      required: true,
    },

    // null when the visitor was not logged in
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // user id as a string if logged in, otherwise the "vid" cookie value
    visitorKey: {
      type: String,
      required: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false }, versionKey: false },
);

internshipEventSchema.index({ internshipId: 1, type: 1, createdAt: -1 });
internshipEventSchema.index({ createdAt: -1, type: 1 });

const InternshipEvent = mongoose.model("InternshipEvent", internshipEventSchema);

export default InternshipEvent;
