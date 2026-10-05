import mongoose from "mongoose";
import ROLES from "../../../../constants/roles.constant.js";
const sessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    userType: {
      type: String,
      enum: [ROLES.ADMIN, ROLES.SUB_ADMIN],
      required: true,
    },
    deviceName: {
      type: String,
    },
    browser: {
      type: String,
    },
    os: {
      type: String,
    },

    ipAddress: {
      type: String,
      required: true,
    },

    location: {
      city: { type: String, default: "Unknown" },
      country: { type: String, default: "Unknown" },
    },

    // Hashed refresh token tied to this specific session
    refreshTokenHash: {
      type: String,
      select: false,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    lastActivityAt: {
      type: Date,
      default: Date.now,
    },

    loggedOutAt: {
      type: Date,
      default: null,
    },

    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Session = mongoose.model("Session", sessionSchema);
export default Session;