import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    uniqueId: {
      type: String,
      unique: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
      default: null,
    },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    userEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    userMobile: {
      type: String,
      trim: true,
      default: "",
    },
    planName: {
      type: String,
      required: true,
      trim: true,
    },
    planDuration: {
      type: String,
      default: "1 Month",
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    currency: {
      type: String,
      default: "INR",
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["ACTIVE", "EXPIRED", "CANCELLED", "PENDING"],
      default: "ACTIVE",
      index: true,
    },
    paymentId: {
      type: String,
      default: null,
    },
    college: {
      type: String,
      default: "",
    },
    branch: {
      type: String,
      default: "",
    },
    degree: {
      type: String,
      default: "",
    },
    yearOfPassing: {
      type: String,
      default: "",
    },
    assignedMentor: {
      type: String,
      default: "",
    },
    nextSession: {
      type: String,
      default: "",
    },
    goals: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

subscriptionSchema.pre("save", function () {
  if (!this.uniqueId) {
    this.uniqueId = `SUB-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
  }
});

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
