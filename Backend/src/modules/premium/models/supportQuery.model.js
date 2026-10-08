
import mongoose from "mongoose";

export const SUPPORT_QUERY_SUBJECTS = [
  "Internship Program Details",
  "Corporate Launchpad Inquiry",
  "Eligibility & Selection Process",
  "Fees, Payment & Refund Terms",
  "Domains & Live Projects",
  "Partner Companies & Placement",
  "Application Status",
  "Technical Support / Login Issue",
  "Other Query",
];

const supportQuerySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email address is required"],
      lowercase: true,
      trim: true,
      maxlength: 254,
    },

    subject: {
      type: String,
      enum: {
        values: SUPPORT_QUERY_SUBJECTS,
        message: "Please select a valid query subject",
      },
      required: [true, "Subject is required"],
    },

    query: {
      type: String,
      required: [true, "Query is required"],
      trim: true,
      minlength: 5,
      maxlength: 2000,
    },

    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "RESOLVED", "CLOSED"],
      default: "PENDING",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Useful for filtering a user's queries by email and status.
supportQuerySchema.index({ email: 1, status: 1, createdAt: -1 });

const SupportQuery = mongoose.model("SupportQuery", supportQuerySchema);

export default SupportQuery;