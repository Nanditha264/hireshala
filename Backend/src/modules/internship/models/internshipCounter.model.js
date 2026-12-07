import mongoose from "mongoose";

const internshipCounterSchema = new mongoose.Schema(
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

const InternshipCounter = mongoose.model(
  "InternshipCounter",
  internshipCounterSchema,
);

export default InternshipCounter;
