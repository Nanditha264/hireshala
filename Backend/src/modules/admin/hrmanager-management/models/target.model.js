import mongoose from "mongoose";

const targetSchema = new mongoose.Schema(
  {
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recruiter",
      required: true,
      index: true,
    },
    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manager",
      required: true,
      index: true,
    },
    month: {
      type: String, // e.g., "October 2026" or "2026-10"
      required: true,
      trim: true,
    },
    targetApplications: {
      type: Number,
      required: true,
      min: 0,
    },
    previousTarget: {
      type: Number,
      default: 0,
      min: 0,
    },
    changedBy: {
      type: String,
      default: "Manager",
      trim: true,
    },
    note: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

targetSchema.index({ recruiterId: 1, month: 1 });
targetSchema.index({ managerId: 1, createdAt: -1 });

const Target = mongoose.model("HrTarget", targetSchema);

export default Target;
