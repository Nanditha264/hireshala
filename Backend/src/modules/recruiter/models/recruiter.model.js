 import mongoose from "mongoose";

const recruiterSchema = new mongoose.Schema(
  {
    // ==========================================
    // AUTH USER CONNECTION
    // ==========================================
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    // ==========================================
    // RECRUITER DETAILS
    // ==========================================
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      minlength: [2, "First name must be at least 2 characters"],
      maxlength: [50, "First name cannot exceed 50 characters"],
    },

    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
      minlength: [2, "Last name must be at least 2 characters"],
      maxlength: [50, "Last name cannot exceed 50 characters"],
    },

    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must be at least 2 characters"],
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },

    // ==========================================
    // RECRUITER PROFILE DETAILS
    // ==========================================
    personalEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },

    contactNumber: {
      type: String,
      trim: true,
    },

    whatsappNumber: {
      type: String,
      trim: true,
    },

    linkedinUrl: {
      type: String,
      trim: true,
    },

    designation: {
      type: String,
      trim: true,
      maxlength: [100, "Designation cannot exceed 100 characters"],
    },

    employeeId: {
      type: String,
      trim: true,
      maxlength: [50, "Employee ID cannot exceed 50 characters"],
    },

    joiningDate: {
      type: Date,
    },

    workLocation: {
      type: String,
      trim: true,
      default: "",
    },

    governmentIdType: {
      type: String,
      trim: true,
      default: "",
    },

    idProofType: {
      type: String,
      trim: true,
      default: "",
    },

    idNumber: {
      type: String,
      trim: true,
      default: "",
    },

    companyEmail: {
      type: String,
      trim: true,
      default: "",
    },

    contactNo: {
      type: String,
      trim: true,
      default: "",
    },

    whatsappNo: {
      type: String,
      trim: true,
      default: "",
    },

    // ==========================================
    // COMPANY DETAILS
    // ==========================================
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      default: null,
      index: true,
    },

    accountType: {
      type: String,
      enum: ["corporate", "individual"],
      default: "corporate",
    },

    industry: {
      type: String,
      trim: true,
      maxlength: [100, "Industry cannot exceed 100 characters"],
    },

    companySize: {
      type: String,
      trim: true,
      maxlength: [50, "Company size cannot exceed 50 characters"],
    },

    website: {
      type: String,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
      maxlength: [200, "Location cannot exceed 200 characters"],
    },

    // ==========================================
    // ENQUIRY DETAILS
    // ==========================================
    enquiryDate: {
      type: Date,
    },

    // ==========================================
    // ADMIN / COMPANY VERIFICATION
    // ==========================================
    isAdminManaged: {
      type: Boolean,
      default: false,
      index: true,
    },

    isManagedHiringHr: {
      type: Boolean,
      default: false,
      index: true,
    },

    // massigned manager id
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manager",
      default: null,
      index: true,
    },

    managedHiringHrId: {
      type: String,
      trim: true,
    },

    jobPostingLimit: {
      type: Number,
      default: 25,
    },

    portalExpiry: {
      type: Date,
      default: null,
    },

    isCompanyVerified: {
      type: Boolean,
      default: false,
      index: true,
    },

    accountStatus: {
      type: String,
      enum: [
        "under_review",
        "approved",
        "rejected",
        "on_hold",
      ],
      default: "under_review",
      index: true,
    },

    // ==========================================
    // PROFILE COMPLETION
    // ==========================================
    profileCompleted: {
      type: Boolean,
      default: false,
      index: true,
    },

    deletedOpportunities: {
      type: [{ deletedAt: { type: Date, default: Date.now } }],
      default: [],
    },

    // ==========================================
    // RECRUITER PLAN & QUOTA CONFIGURATION
    // ==========================================
    planConfig: {
      planType: {
        type: String,
        enum: ["Default", "Custom", "Disabled"],
        default: "Default",
      },
      customFreeLimit: {
        type: Number,
        min: 1,
        default: 10,
      },
      customAppLimitType: {
        type: String,
        enum: ["Number", "Unlimited"],
        default: "Number",
      },
      customAppLimitNumber: {
        type: Number,
        min: 1,
        default: 100,
      },
      customValidFrom: {
        type: Date,
        default: null,
      },
      customValidTo: {
        type: Date,
        default: null,
      },
      customStatus: {
        type: String,
        enum: ["Active", "Expired", "Inactive"],
        default: "Active",
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Recruiter = mongoose.model("Recruiter", recruiterSchema);

export default Recruiter;