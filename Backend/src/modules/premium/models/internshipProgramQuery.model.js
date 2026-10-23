
import mongoose from "mongoose";

export const INTERNSHIP_PROFILES = [
  "Software Development",
  "Web Development",
  "Mobile App Development",
  "Data Analytics",
  "Artificial Intelligence / Machine Learning",
  "Digital Marketing",
  "Human Resources / Recruitment",
  "Graphic Design / UI/UX",
  "Business Development / Sales",
  "Finance / Accounting",
  "Content Writing",
  "Other / Need Guidance",
];

const internshipProgramQuerySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email address is required"],
      lowercase: true,
      trim: true,
      maxlength: 254,
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    whatsappNumber: {
      type: String,
      trim: true,
    },

    profile: {
      type: String,
      enum: {
        values: INTERNSHIP_PROFILES,
        message: "Please select a valid internship profile",
      },
      required: [true, "Profile is required"],
    },

    question: {
      type: String,
      trim: true,
      minlength: 5,
      maxlength: 2000,
    },

    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "RESOLVED", "CLOSED"],
      default: "PENDING",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Useful for filtering a user's queries by email and status.
internshipProgramQuerySchema.index({ email: 1, status: 1, createdAt: -1 });

const InternshipProgramQuery = mongoose.model("InternshipProgramQuery", internshipProgramQuerySchema);

export default InternshipProgramQuery;