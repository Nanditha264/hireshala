import mongoose from "mongoose";

const launchpadEnrollmentCounterSchema = new mongoose.Schema(
  {
    year: {
      type: Number,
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

const LaunchpadEnrollmentCounter = mongoose.model(
  "LaunchpadEnrollmentCounter",
  launchpadEnrollmentCounterSchema
);

export default LaunchpadEnrollmentCounter;