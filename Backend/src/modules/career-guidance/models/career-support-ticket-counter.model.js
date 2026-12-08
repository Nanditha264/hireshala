import mongoose from "mongoose";

const careerSupportTicketCounterSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    sequence: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model(
  "CareerSupportTicketCounter",
  careerSupportTicketCounterSchema,
);
