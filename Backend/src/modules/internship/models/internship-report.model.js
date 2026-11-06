import mongoose from "mongoose";

export const INTERNSHIP_REPORT_REASONS = Object.freeze([
  "SPAM",
  "FAKE",
  "MISLEADING",
  "INAPPROPRIATE",
  "OTHER",
]);

export const INTERNSHIP_REPORT_STATUS = Object.freeze({
  PENDING: "PENDING",
  REVIEWED: "REVIEWED",
  DISMISSED: "DISMISSED",
  ACTIONED: "ACTIONED",
});

const internshipReportSchema = new mongoose.Schema(
  {
    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    reason: {
      type: String,
      enum: INTERNSHIP_REPORT_REASONS,
      required: true,
    },

    note: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },

    // Used later by the admin team to review reports
    status: {
      type: String,
      enum: Object.values(INTERNSHIP_REPORT_STATUS),
      default: INTERNSHIP_REPORT_STATUS.PENDING,
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

// One report per user per internship
internshipReportSchema.index({ internshipId: 1, userId: 1 }, { unique: true });

const InternshipReport = mongoose.model(
  "InternshipReport",
  internshipReportSchema,
);

export default InternshipReport;
