import mongoose from "mongoose";

export const MANAGED_HIRING_STATUS = Object.freeze({
  NEW: "NEW",
  CONTACTED: "CONTACTED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  REJECTED: "REJECTED",
});

const managedHiringSchema = new mongoose.Schema(
  {
    /* -------------------------------------------------------------------------- */
    /*                           Company Details                                  */
    /* -------------------------------------------------------------------------- */

    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    contactPersonName: {
      type: String,
      required: [true, "Contact person name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    workEmail: {
      type: String,
      required: [true, "Work email is required"],
      lowercase: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    companyWebsite: {
      type: String,
      required: [true, "Company website is required"],
      trim: true,
    },

    companyAddress: {
      type: String,
      required: [true, "Company address is required"],
      trim: true,
      maxlength: 300,
    },

    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
      maxlength: 100,
    },

    /* -------------------------------------------------------------------------- */
    /*                          Hiring Requirements                               */
    /* -------------------------------------------------------------------------- */

    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: 150,
    },

    hiringType: {
      type: String,
      required: [true, "Hiring type is required"],
      trim: true,
    },

    candidateType: {
      type: String,
      required: [true, "Candidate type is required"],
      trim: true,
    },

    numberOfOpenings: {
      type: Number,
      required: [true, "Number of openings is required"],
      min: 1,
    },

    jobLocation: {
      type: String,
      required: [true, "Job location is required"],
      trim: true,
    },

    experienceRequired: {
      type: String,
      trim: true,
      default: "",
    },

    salaryRange: {
      type: String,
      required: [true, "Salary / stipend range is required"],
      trim: true,
    },

    expectedHiringTimeline: {
      type: String,
      required: [true, "Expected hiring timeline is required"],
      trim: true,
    },

    hiringRequirement: {
      type: String,
      required: [true, "Hiring requirement / job details are required"],
      trim: true,
      maxlength: 5000,
    },

    /* -------------------------------------------------------------------------- */
    /*                              Hiring Status                                 */
    /* -------------------------------------------------------------------------- */

    status: {
      type: String,
      enum: Object.values(MANAGED_HIRING_STATUS),
      default: MANAGED_HIRING_STATUS.NEW,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

/* -------------------------------------------------------------------------- */
/*                                  Indexes                                   */
/* -------------------------------------------------------------------------- */

managedHiringSchema.index({
  status: 1,
  createdAt: -1,
});

managedHiringSchema.index({
  workEmail: 1,
});

managedHiringSchema.index({
  companyName: "text",
  contactPersonName: "text",
  jobRole: "text",
});

const ManagedHiring = mongoose.model("ManagedHiring", managedHiringSchema);

export default ManagedHiring;
