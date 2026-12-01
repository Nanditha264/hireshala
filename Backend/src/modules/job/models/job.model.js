import mongoose from "mongoose";

export const JOB_WORK_MODES = Object.freeze({
  REMOTE: "REMOTE",
  HYBRID: "HYBRID",
  WORK_FROM_OFFICE: "WORK_FROM_OFFICE",
});

export const JOB_STATUS = Object.freeze({
  DRAFT: "DRAFT",
  UNDER_REVIEW: "UNDER_REVIEW",
  PUBLISHED: "PUBLISHED",
  REJECTED: "REJECTED",
  CLOSED: "CLOSED",
  EXPIRED: "EXPIRED",
  ON_HOLD: "ON_HOLD",
  PENDING_PAYMENT: "PENDING_PAYMENT",
});

export const JOB_POSTED_BY_TYPES = Object.freeze({
  MANAGED_BY_HIRESHALA: "MANAGED_BY_HIRESHALA",
  POSTED_DIRECTLY_BY_COMPANY: "POSTED_DIRECTLY_BY_COMPANY",
});

export const EMPLOYMENT_TYPES = Object.freeze({
  FULL_TIME: "FULL_TIME",
  CONTRACT: "CONTRACT",
});

const jobSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: [true, "Company id is required"],
      index: true,
    },

    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recruiter",
      required: [true, "Recruiter id is required"],
      index: true,
    },

    jobId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    employmentType: {
      type: String,
      required: [true, "Employment type is required"],
      enum: Object.values(EMPLOYMENT_TYPES),
      index: true,
    },

    numberOfOpenings: {
      type: Number,
      min: 0,
      default: 0,
    },

    experience: {
      type: String,
      required: [true, "Experience is required"],
      trim: true,
      maxlength: 60,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      maxlength: 100,
    },

    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
      maxlength: 100,
    },

    location: {
      city: {
        type: String,
        required: [true, "City is required"],
        trim: true,
      },
      state: {
        type: String,
        required: [true, "State is required"],
        trim: true,
      },
      country: {
        type: String,
        default: "India",
        trim: true,
      },
    },

    workMode: {
      type: String,
      enum: Object.values(JOB_WORK_MODES),
      required: [true, "Work mode is required"],
      index: true,
    },

    applicationEndDate: {
      type: Date,
      default: null,
    },

    aboutTheRole: {
      type: String,
      required: [true, "About the role is required"],
      trim: true,
      maxlength: 5000,
      index: true,
    },

    roleResponsibilities: {
      type: [String],
      default: [],
    },

    requirements: {
      type: [String],
      default: [],
    },
    preferredQualifications: {
      type: [String],
      default: [],
    },

    eligibility: {
      type: [String],
      default: [],
    },

    additionalInfo: {
      type: String,
      trim: true,
      maxLength: 5000,
      default: "",
    },

    skills: {
      type: [String],
      default: [],
    },

    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: 120,
      index: true,
    },

    package: {
      isNotDisclosed: {
        type: Boolean,
        default: false,
      },
      minCTC: {
        type: Number,
        min: 0,
        default: null,
      },
      maxCTC: {
        type: Number,
        min: 0,
        default: null,
      },
    },

    additionalCompensation: {
      type: String,
      trim: true,
      maxLength: 1000,
      default: "",
    },

    employeeBenefits: {
      type: [String],
      default: [],
    },

    additionalEmployeeBenefits: {
      type: String,
      trim: true,
      maxLength: 5000,
      default: "",
    },

    hiringHighlights: {
      type: [String],
      default: [],
    },

    postedByType: {
      type: String,
      enum: Object.values(JOB_POSTED_BY_TYPES),
      default: JOB_POSTED_BY_TYPES.POSTED_DIRECTLY_BY_COMPANY,
      index: true,
    },

    isManaged: {
      type: Boolean,
      default: false,
      index: true,
    },

    badge: {
      type: String,
      default: "",
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: Object.values(JOB_STATUS),
      default: JOB_STATUS.DRAFT,
      index: true,
    },
    postingPlan: {
      type: String,
      enum: ["FREE", "PREMIUM", "free", "premium"],
      default: "free",
    },
    plan: {
      type: String,
      enum: ["FREE", "PREMIUM"],
      default: "FREE",
    },
    isPaid: {
      type: Boolean,
      default: false,
      index: true,
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },
    contactEmail: {
      type: String,
      trim: true,
      default: "",
    },
    applicationInstructions: {
      type: String,
      trim: true,
      default: "",
    },

  },
  {
    timestamps: true,
    versionKey: false,
  },
);

jobSchema.index({
  title: "text",
  department: "text",
  category: "text",
  "location.city": "text",
  "location.state": "text",
});

jobSchema.index({ workMode: 1, status: 1, createdAt: -1 });

const Job = mongoose.model("Job", jobSchema);

export default Job;