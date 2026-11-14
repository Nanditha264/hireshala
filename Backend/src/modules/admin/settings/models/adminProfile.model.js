import mongoose from "mongoose";
import ApiError from "../../../../../utils/apiError.util.js";

const adminProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: 100,
    },

    phone: {
      type: String,
      required: [true, "Mobile number is required"],
      trim: true,
      match: [/^\+?[0-9\s-]{7,15}$/, "Invalid phone number format"],
    },

    designation: {
      type: String,
      required: [true, "Designation is required"],
      trim: true,
      maxlength: 100,
    },

    organizationName: {
      type: String,
      required: [true, "Organization name is required"],
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[\w.%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/, "Invalid email format"],
    },

    officialBusinessEmail: {
      type: String,
      required: [true, "Official business email is required"],
      trim: true,
      lowercase: true,
      match: [/^[\w.%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/, "Invalid email format"],
    },

    companyWebsite: {
      type: String,
      trim: true,
      default: "",
    },

    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
    },

    stateProvince: {
      type: String,
      required: [true, "State / Province is required"],
      trim: true,
    },

    avatarUrl: {
      type: String,
      default: null,
    },

    twoFactorEnabled: {
      type: Boolean,
      default: false,
    },

    twoFactorSecret: {
      type: String,
      select: false,
      default: null,
    },

    passwordUpdatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true, versionKey: false }
);

adminProfileSchema.pre("save", async function () {
  if (this.isNew) {
    const count = await this.constructor.countDocuments();
    if (count >= 1) {
      throw new ApiError(500, "An admin profile already exists. Only one admin is allowed.");
    }
  }
});

const AdminProfile = mongoose.model("AdminProfile", adminProfileSchema);
export default AdminProfile;
