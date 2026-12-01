import mongoose from "mongoose";

const launchpadPaymentEntrySchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    mode: {
      type: String,
      required: true,
      trim: true,
    },
    account: {
      type: String,
      trim: true,
      default: "",
    },
    verification: {
      type: String,
      trim: true,
      default: "Verified — Receipt confirmed",
    },
    reference: {
      type: String,
      trim: true,
      default: "",
    },
    remarks: {
      type: String,
      trim: true,
      default: "",
    },
    recordedBy: {
      type: String,
      trim: true,
      default: "Admin",
    },
    isOffline: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const launchpadEnrollmentSchema = new mongoose.Schema(
  {
    enrollmentId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },

    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: true,
      index: true,
    },

    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CorporateLaunchpadApplication",
      required: true,
      unique: true,
      index: true,
    },

    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "IndustryPartner",
      default: null,
      index: true,
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "ONGOING",
        "COMPLETED",
        "ONBOARDED",
        "REJECTED",
      ],
      default: "PENDING",
      index: true,
    },

    totalFee: {
      type: Number,
      default: 120000,
      min: 0,
    },

    rejectionReason: {
      type: String,
      trim: true,
      default: "",
    },

    payments: {
      type: [launchpadPaymentEntrySchema],
      default: [],
    },

    startDate: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const LaunchpadEnrollment = mongoose.model(
  "LaunchpadEnrollment",
  launchpadEnrollmentSchema
);

export default LaunchpadEnrollment;