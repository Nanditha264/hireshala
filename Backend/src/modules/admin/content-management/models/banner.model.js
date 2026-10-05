import mongoose from "mongoose";

export const PORTALS = Object.freeze({
  PUBLIC_WEBSITE: "PUBLIC_WEBSITE",
  STUDENT_PORTAL: "STUDENT_PORTAL",
  RECRUITER_PORTAL: "RECRUITER_PORTAL",
});

export const BANNER_TYPES = Object.freeze({
  SINGLE_BANNER: "SINGLE_BANNER",
  CAROUSEL: "CAROUSEL",
});

export const BANNER_STATUS = Object.freeze({
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
});

const bannerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Banner title is required"],
      trim: true,
      maxlength: 120,
    },
    portal: {
      type: String,
      enum: Object.values(PORTALS),
      required: [true, "Portal is required"],
      index: true,
    },
    type: {
      type: String,
      enum: Object.values(BANNER_TYPES),
      default: BANNER_TYPES.SINGLE_BANNER,
      index: true,
    },
    status: {
      type: String,
      enum: Object.values(BANNER_STATUS),
      default: BANNER_STATUS.ACTIVE,
      index: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    heading: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    subHeading: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    ctaText: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    ctaUrl: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    linkUrl: {
      type: String,
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Banner = mongoose.model("Banner", bannerSchema);

export default Banner;
