import mongoose from "mongoose";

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
      ],
      default: "PENDING",
      index: true,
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