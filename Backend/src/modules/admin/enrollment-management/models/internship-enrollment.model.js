import mongoose from "mongoose";

const internshipEnrollmentSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: [true, "Candidate ID is required"],
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: [
        "PENDING",
        "SELECTED",
        "REFUND",
        "ONGOING",
        "RUNNING",
        "COMPLETED",
      ],
      default: "PENDING",
      index: true,
    },
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PremiumApplication",
      default: null,
    },
    timeCycle: {
      type: Number,
      default: 0, // Number of days (e.g. 25 representing "25 Days")
    },
    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      default: null,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const InternshipEnrollment = mongoose.model(
  "InternshipEnrollment",
  internshipEnrollmentSchema
);

export default InternshipEnrollment;
