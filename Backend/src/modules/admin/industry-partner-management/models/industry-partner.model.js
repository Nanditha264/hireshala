import mongoose from "mongoose";

const industryPartnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Partner name is required"],
      trim: true,
      index: true,
    },
    website: {
      type: String,
      trim: true,
      default: "",
    },
    logo: {
      type: String,
      trim: true,
      default: "",
    },
    industry: {
      type: String,
      trim: true,
      default: "Technology",
    },
    companyType: {
      type: String,
      trim: true,
      default: "Enterprise",
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    visible: {
      type: Boolean,
      default: true,
      index: true,
    },
    category: {
      type: String,
      enum: ["WEBSITE_LOGO", "DIRECTORY", "NOT_LISTED"],
      default: "WEBSITE_LOGO",
      index: true,
    },
    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

industryPartnerSchema.index({ name: "text", website: "text" });

const IndustryPartner = mongoose.model("IndustryPartner", industryPartnerSchema);

export default IndustryPartner;
