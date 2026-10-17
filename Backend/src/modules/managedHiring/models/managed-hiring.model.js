import mongoose from "mongoose";

export const MANAGED_HIRING_STATUS = {
  NEW: "NEW",
  CONTACTED: "CONTACTED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
};

const managedHiringRequestSchema = new mongoose.Schema(
  {
    company: {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      contactPersonName: {
        type: String,
        required: true,
        trim: true,
      },
      workEmail: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
      },
      phone: {
        type: String,
        required: true,
        trim: true,
      },
      website: {
        type: String,
        required: true,
        trim: true,
      },
      address: {
        type: String,
        required: true,
        trim: true,
      },
      country: {
        type: String,
        required: true,
        trim: true,
      },
    },

    hiring: {
      jobRole: {
        type: String,
        required: true,
        trim: true,
      },

      hiringType: {
        type: String,
        enum: ["FULL_TIME", "INTERNSHIP", "CONTRACT", "PART_TIME"],
        required: true,
      },

      candidateType: {
        type: String,
        enum: ["FRESHER", "EXPERIENCED", "BOTH"],
        required: true,
      },

      numberOfOpenings: {
        type: Number,
        required: true,
        min: 1,
        validate: {
          validator: Number.isInteger,
          message: "Number of openings must be an integer",
        },
      },

      jobLocation: {
        type: String,
        enum: ["ONSITE", "HYBRID", "REMOTE"],
        required: true,
      },

      experienceRequired: {
        type: String,
        enum: ["FRESHER", "1-2_YEARS", "2-5_YEARS", "5_PLUS_YEARS"],
        required: true,
      },

      salaryRange: {
        type: String,
        required: true,
        trim: true,
      },

      expectedTimeline: {
        type: String,
        enum: [
          "WITHIN_7_DAYS",
          "WITHIN_15_DAYS",
          "WITHIN_30_DAYS",
          "MORE_THAN_30_DAYS",
        ],
        required: true,
      },

      jobDetails: {
        type: String,
        required: true,
        trim: true,
      },
    },

    status: {
      type: String,
      enum: Object.values(MANAGED_HIRING_STATUS),
      default: "NEW",
    },
  },
  {
    timestamps: true,
  }
);

const ManagedHiringRequest = mongoose.model(
  "ManagedHiringRequest",
  managedHiringRequestSchema
);

export default ManagedHiringRequest;