
import mongoose from "mongoose";

const managerSchema = new mongoose.Schema(
  {
    // Link to the shared User account
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // Unique human-readable ID (e.g. HSMG-001)
    managerID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      immutable: true,
    },

    // Manager profile information
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobileNumber: {
      type: String,
      required: true,
      trim: true,
    },

    // Optional account expiry; null means no expiry
    expiryDate: {
      type: Date,
      default: null,
    },

    // Admin who created this manager
    // createdBy: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "User",
    //   required: true,
    // },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


const Manager = mongoose.model("Manager", managerSchema);

export default Manager;
