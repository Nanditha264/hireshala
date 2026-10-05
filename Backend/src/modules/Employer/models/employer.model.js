import mongoose from "mongoose";

export const EMPLOYER_STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  PENDING: "PENDING",
  UNDER_REVIEW: "UNDER_REVIEW",
  REJECTED: "REJECTED",
  SUSPENDED: "SUSPENDED",
};

export const COMPANY_SIZE_OPTIONS = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "500-1000",
  "1000+",
];

const employerSchema = new mongoose.Schema(
  {
    // Company Information
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must be at least 2 characters"],
      maxlength: [150, "Company name cannot exceed 150 characters"],
    },
    companyEmail: {
      type: String,
      required: [true, "Company email is required"],
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]{1,254}@[^\s@]{1,254}\.[^\s@]{2,63}$/,
        "Please provide a valid company email address",
      ],
    },
    website: {
      type: String,
      trim: true,
      default: "",
    },
    industry: {
      type: String,
      required: [true, "Industry is required"],
      trim: true,
      maxlength: [100, "Industry cannot exceed 100 characters"],
    },
    companySize: {
      type: String,
      required: [true, "Company size is required"],
      enum: Object.values(COMPANY_SIZE_OPTIONS),
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
      default: "",
    },

    // Company Logo
    logo: {
      type: String,
      trim: true,
      default: "",
    },

    // Contact Person Information
    contactPerson: {
      fullName: {
        type: String,
        required: [true, "Contact person full name is required"],
        trim: true,
      },
      designation: {
        type: String,
        required: [true, "Contact person designation is required"],
        trim: true,
      },
      workEmail: {
        type: String,
        required: [true, "Contact person work email is required"],
        lowercase: true,
        trim: true,
        match: [
          /^[^\s@]{1,254}@[^\s@]{1,254}\.[^\s@]{2,63}$/,
          "Please provide a valid work email address",
        ],
      },
      phoneCode: {
        type: String,
        trim: true,
        default: "+91",
      },
      phoneNumber: {
        type: String,
        required: [true, "Contact person phone number is required"],
        trim: true,
      },
    },

    // Company Address
    address: {
      addressLine1: {
        type: String,
        required: [true, "Address line 1 is required"],
        trim: true,
      },
      addressLine2: {
        type: String,
        trim: true,
        default: "",
      },
      country: {
        type: String,
        required: [true, "Country is required"],
        trim: true,
      },
      state: {
        type: String,
        required: [true, "State is required"],
        trim: true,
      },
      city: {
        type: String,
        required: [true, "City is required"],
        trim: true,
      },
      pinCode: {
        type: String,
        required: [true, "Pin / Postal code is required"],
        trim: true,
      },
    },

    // Employer Account Settings
    accountSettings: {
      sendWelcomeEmail: {
        type: Boolean,
        default: true,
      },
      accountStatus: {
        type: Boolean,
        default: true, // true = Active, false = Inactive
      },
    },

    // Global Status
    status: {
      type: String,
      enum: Object.values(EMPLOYER_STATUS),
      default: EMPLOYER_STATUS.ACTIVE,
    },

    // Audit Info
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "createdByModel",
    },
    createdByModel: {
      type: String,
      enum: ["Admin", "User", "Recruiter"],
      default: "Admin",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/* -------------------------------------------------------------------------- */
/*                                Indexes                                     */
/* -------------------------------------------------------------------------- */
employerSchema.index({
  companyName: "text",
  industry: "text",
  "contactPerson.fullName": "text",
  "address.city": "text",
});
employerSchema.index({ companyName: 1 });
employerSchema.index({ companyEmail: 1 });
employerSchema.index({ industry: 1 });
employerSchema.index({ status: 1 });
employerSchema.index({ "accountSettings.accountStatus": 1 });

const Employer = mongoose.model("Employer", employerSchema);

export default Employer;
