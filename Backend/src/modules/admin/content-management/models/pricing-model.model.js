import mongoose from "mongoose";

export const PRICING_KEYS = Object.freeze({
  INTERNSHIP_PROGRAM: "INTERNSHIP_PROGRAM",
  CAREER_LAUNCHPAD: "CAREER_LAUNCHPAD",
  CAREER_GUIDANCE: "CAREER_GUIDANCE",
  JOB_POSTING: "JOB_POSTING",
  PREMIUM_OPPORTUNITY: "PREMIUM_OPPORTUNITY",
});

const pricingModelSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      enum: Object.values(PRICING_KEYS),
      required: [true, "Pricing model key is required"],
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Pricing model name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Pricing model description is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    currency: {
      type: String,
      default: "INR",
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const PricingModel = mongoose.model("PricingModel", pricingModelSchema);

export default PricingModel;