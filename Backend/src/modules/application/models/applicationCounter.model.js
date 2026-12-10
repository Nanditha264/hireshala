import mongoose from "mongoose";

const applicationCounterSchema = new mongoose.Schema(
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
  },
);

const ApplicationCounter = mongoose.model(
  "ApplicationCounter",
  applicationCounterSchema,
);

export default ApplicationCounter;
