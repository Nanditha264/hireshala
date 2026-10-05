import mongoose from "mongoose";

export const COMMUNICATION_TYPES = Object.freeze({
  NOTIFICATION: "NOTIFICATION",
  ANNOUNCEMENT: "ANNOUNCEMENT",
});

export const AUDIENCE_TYPES = Object.freeze({
  ALL_USERS: "ALL_USERS",
  STUDENTS_ONLY: "STUDENTS_ONLY",
  PREMIUM_MEMBERS: "PREMIUM_MEMBERS",
  RECRUITERS: "RECRUITERS",
});

export const COMMUNICATION_STATUS = Object.freeze({
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
});

const platformCommunicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 100,
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: 2000,
    },
    type: {
      type: String,
      enum: Object.values(COMMUNICATION_TYPES),
      required: [true, "Communication type is required"],
      index: true,
    },
    audience: {
      type: String,
      enum: Object.values(AUDIENCE_TYPES),
      required: [true, "Target audience is required"],
      index: true,
    },
    category: {
      type: String,
      trim: true,
      default: "",
    },
    attachmentUrl: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(COMMUNICATION_STATUS),
      default: COMMUNICATION_STATUS.PUBLISHED,
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const PlatformCommunication = mongoose.model(
  "PlatformCommunication",
  platformCommunicationSchema
);

export default PlatformCommunication;
