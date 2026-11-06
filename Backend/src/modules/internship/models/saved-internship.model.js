import mongoose from "mongoose";

const savedInternshipSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

// One bookmark per user per internship
savedInternshipSchema.index({ userId: 1, internshipId: 1 }, { unique: true });
savedInternshipSchema.index({ userId: 1, createdAt: -1 });

const SavedInternship = mongoose.model("SavedInternship", savedInternshipSchema);

export default SavedInternship;
