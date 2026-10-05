import mongoose from "mongoose";

const recruiterEnquirySchema = new mongoose.Schema(
  {
// ==========================================
// RECRUITER REFERENCE
// Stores the logged-in recruiter who submitted this enquiry.
// Useful for identifying the recruiter and supporting
// future features like enquiry history, tracking, and analytics.
// ==========================================
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recruiter",
      required: [true, "Recruiter id is required"],
      index: true,
    },

    recruiterFullName: {
      type: String,
      required: [true, "Recruiter full name is required"],
      trim: true,
      maxlength: [100, "Recruiter full name cannot exceed 100 characters"],
    },

    designation: {
      type: String,
      required: [true, "Designation is required"],
      trim: true,
      maxlength: [100, "Designation cannot exceed 100 characters"],
    },

    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [150, "Company name cannot exceed 150 characters"],
    },

    contactNumber: {
      type: String,
      required: [true, "Contact number is required"],
      trim: true,
    },

    officialEmail: {
      type: String,
      required: [true, "Official email is required"],
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

recruiterEnquirySchema.index({
  recruiterId: 1,
  createdAt: -1,
});

const RecruiterEnquiry = mongoose.model(
  "RecruiterEnquiry",
  recruiterEnquirySchema,
);

export default RecruiterEnquiry;
