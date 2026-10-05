import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    name: 
    {
       type: String, 
       required: [true, "Role name is required"], 
       unique: true,
        trim: true, 
        maxlength: 80 
      },

    description: 
    { 
      type: String, 
      trim: true, 
      maxlength: 300, 
      default: "" 
    },
    isSystemRole: 
    {
       type: Boolean,
       default: false
       },
    permissions: {
      type: [{
        _id: false,
        module: { type: String, required: true, trim: true },
        actions: { type: [String], default: [] },
      }],
      default: [],
    },
  },
  { 
    timestamps: true, 
    versionKey: false 
  }
);

export default mongoose.model("AdminAccessRole", roleSchema);
