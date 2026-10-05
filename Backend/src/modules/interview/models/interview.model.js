import mongoose from "mongoose";

export const Status = Object.freeze({
  UPCOMING: "UPCOMING",
  MISSED: "MISSED",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
  RESCHEDULED: "RESCHEDULED",
});

const interviewSchema = new mongoose.Schema(
  {
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      index: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: false,
      default: null,
      index: true,
    },
    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: false,
      default: null,
      index: true,
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(Status),
      default: Status.UPCOMING,
    },
  },
  { timestamps: true },
);

// 🛡️ PRE-SAVE HOOK: Enforce data integrity rules
interviewSchema.pre("save", function () {
  const hasJob = Boolean(this.jobId);
  const hasInternship = Boolean(this.internshipId);

  // Rule 1: At least one must be provided
  if (!hasJob && !hasInternship) {
    throw new Error(
      "An interview must be linked to either a jobId or an internshipId.",
    );
  }

  // Rule 2: Cannot have both at the same time
  if (hasJob && hasInternship) {
    throw new Error(
      "An interview cannot have both a jobId and an internshipId simultaneously.",
    );
  }
});

export const Interview = mongoose.model("Interview", interviewSchema);
