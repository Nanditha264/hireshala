import mongoose from "mongoose";
import {
  personalSchema,
  academicsSchema,
  experienceSchema,
  preferencesSchema,
  resumeSchema,
} from "./candidateProfile.schemas.js";
const candidateSchema = new mongoose.Schema(
  {
    // Connection with User authentication
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // Candidate identity
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    
    personal: {
      type: personalSchema,
      default: {},
    },

    academics: {
      type: academicsSchema,
      default: {},
    },

    experience: {
      type: experienceSchema,
      default: {
        hasExperience: false,
        experiences: [],
      },
    },

    preferences: {
      type: preferencesSchema,
      default: {},
    },

    resume: {
      type: resumeSchema,
      default: null,
    },

    // Profile completion tracking
    profileCompletionPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    profileCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Candidate = mongoose.model(
  "Candidate",
  candidateSchema
);

export default Candidate;