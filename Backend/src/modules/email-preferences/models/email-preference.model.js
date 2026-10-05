import mongoose from "mongoose";
import { DEFAULT_EMAIL_PREFERENCES } from "../email-preference.constants.js";

const emailPreferenceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    jobsAndInternships: {
      type: Boolean,
      default: DEFAULT_EMAIL_PREFERENCES.jobsAndInternships,
    },
    applicationAndProfileUpdates: {
      type: Boolean,
      default: DEFAULT_EMAIL_PREFERENCES.applicationAndProfileUpdates,
    },
    professionalAndGuidanceContent: {
      type: Boolean,
      default: DEFAULT_EMAIL_PREFERENCES.professionalAndGuidanceContent,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const EmailPreference = mongoose.model("EmailPreference", emailPreferenceSchema);

export default EmailPreference;
