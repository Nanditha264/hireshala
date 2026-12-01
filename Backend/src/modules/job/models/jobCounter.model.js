import mongoose from "mongoose";

const jobCounterSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
    },
    sequence: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

const JobCounter = mongoose.model("JobCounter", jobCounterSchema);

export default JobCounter;
