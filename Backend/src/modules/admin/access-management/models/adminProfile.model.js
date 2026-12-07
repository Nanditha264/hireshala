import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
  { module: 
    { 
      type: String, 
      required: true, 
      trim: true 
    }, actions: 
    { 
      type: [String], default: [] } },
  { _id: false }
);

const subAdminProfileSchema = new mongoose.Schema(
  {
    user: 
    { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true,
      unique: true
       },

    fullName: 
    { 
      type: String, 
      required: [true, "Full name is required"],
      trim: true, 
      maxlength: 120 
      },

    role: 
    { 
      type: mongoose.Schema.Types.ObjectId, ref: "AdminAccessRole", required: true },
    permissions: 
    {
       type: [permissionSchema], 
       default: []
       },
    expiryDate:
     { 
      type: Date, 
      default: null 
    },
    isActive: 
    {
       type: Boolean,
        default: true 
      },
    canExportCsv:
    {
      type: Boolean,
      default: false
    },
    createdBy: 
    { 
      type: mongoose.Schema.Types.ObjectId,
       ref: "User", 
       required: true 
      },
  },
  { 
    timestamps: true, versionKey: false 
  }
);

subAdminProfileSchema.index({ role: 1, isActive: 1 });

// Preserve the existing collection name so renaming the model does not split current data.
export default mongoose.model(
  "SubAdminProfile",
  subAdminProfileSchema,
);
