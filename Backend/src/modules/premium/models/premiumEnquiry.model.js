import mongoose from "mongoose";

const premiumEnquirySchema = new mongoose.Schema(
  {
    enquiryId: {
      type: String,
      unique: true,
      index: true,
      immutable: true,
    },

    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email address is required"],
      lowercase: true,
      trim: true,
    },

    whatsappNumber: {
      type: String,
      required: [true, "WhatsApp number is required"],
      trim: true,
    },

    interest: {
      type: String,
      required: [true, "Interest is required"],
      trim: true,
      maxlength: 1000,
    },

    program: {
      type: String,
      enum: [
        "PREMIUM_INTERNSHIP",
        "CORPORATE_LAUNCHPAD",
        "GENERAL",
      ],
      required: [true, "Program is required"],
      index: true,
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "IN_PROGRESS",
        "RESOLVED",
        "CLOSED",
      ],
      default: "PENDING",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Useful for Admin filtering/searching.
premiumEnquirySchema.index({
  email: 1,
  program: 1,
  status: 1,
});

premiumEnquirySchema.index({
  whatsappNumber: 1,
  program: 1,
  status: 1,
});

premiumEnquirySchema.index({
  program: 1,
  status: 1,
  createdAt: -1,
});


const PremiumEnquiry = mongoose.model(
  "PremiumEnquiry",
  premiumEnquirySchema,
);  

export default PremiumEnquiry;