import mongoose from "mongoose";
import { PREMIUM_BATCHES } from "../constants/premium.constants.js";



  // Skill Proficiency

const skillProficiencySchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: true,
      trim: true,
    },

    proficiency: {
      type: String,
      enum: [
        "BASIC",
        "BEGINNER",
        "INTERMEDIATE",
        "ADVANCED",
        "EXPERT",
      ],
      required: true,
    },
  },
  {
    _id: false,
  }
);

//   Internship Program Selection

const internshipProgramSelectionSchema = new mongoose.Schema(
  {
    internshipProgram: {
      type: String,
      enum: [
        "PREMIUM_INTERNSHIP_PROGRAM",
      ],
      default: "PREMIUM_INTERNSHIP_PROGRAM",
    },

    preferredDomain: {
      type: String,
      enum: [
        "Web Development",
        "Mobile App Development",
        "Artificial Intelligence (AI)",
        "Machine Learning",
        "Data Analytics",
        "Cloud Computing",
        "Cyber Security",
        "Site Reliability Engineering (SRE)",
        "Full Stack Development",
        "Data Administration",
        "Product Management",
        "Finance",
        "Sales",
        "Human Resource",
        "Business Development",
        "Graphic Design",
        "ERP & SAP",
        "Oracle Technologies",
        "CRM Management",
        "Game Development",
        "Animation & VFX",
        "Media & Entertainment",
        "Automotive Engineering",
        "Intellectual Property (IP)",
        "Software Development",
        "Data Science",
        "UI/UX Design",
        "Digital Marketing",
        "Others"
        
      ],
    },

    preferredBatch: {
      type: String,
      enum: PREMIUM_BATCHES
  
    },

    joiningAvailability: {
      type: String,
      enum: [
        "IMMEDIATELY",
        "WITHIN_A_WEEK",
        "WITHIN_A_MONTH",
        "TWO_TO_THREE_MONTHS",
      ],
    },

    preferredWorkMode: {
      type: String,
      enum: [
        "ONSITE",
        "REMOTE",
        "HYBRID",
        "OPEN_TO_ALL",
      ],
    },
  },
  {
    _id: false,
  }
);
 //  Role Readiness

const roleReadinessSchema = new mongoose.Schema(
  {
    skillProficiencies: {
      type: [skillProficiencySchema],
      default: [],
    },

    projectExperience: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    previousInternshipExperience: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    portfolio: {
      type: String,
      trim: true,
    },

    github: {
      type: String,
      trim: true,
    },

    linkedin: {
      type: String,
      trim: true,
    },

    motivationStatement: {
      type: String,
      trim: true,
      maxlength: 150,
    },
  },
  {
    _id: false,
  }
);


  // Declaration

const declarationSchema = new mongoose.Schema(
  {
    informationAccurate: {
      type: Boolean,
      default: false,
    },

    agreeToTermsAndConditions: {
      type: Boolean,
      default: false,
    },

    consentToPrivacyPolicy: {
      type: Boolean,
      default: false,
    },


    acceptedAt: Date,
  },
  {
    _id: false,
  }
);

//   Premium Application

const premiumApplicationSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: true,
      unique: true,
      index: true,
    },
    internshipProgramSelection: {
      type: internshipProgramSelectionSchema,
      default: {},
    },
    roleReadiness: {
      type: roleReadinessSchema,
      default: {},
    },
    declaration: {
      type: declarationSchema,
      default: {},
    },
    applicationStatus: {
      type: String,
      enum: ["DRAFT", "SUBMITTED"],
      default: "DRAFT",
      index: true,
    },

    reviewStatus: {
      type: String,
      enum: ["UNDER_REVIEW", "ACCEPTED", "REJECTED"],
      default: "UNDER_REVIEW",
      index: true,
    },
    submittedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);
const PremiumApplication = mongoose.model(
  "PremiumApplication",
  premiumApplicationSchema
);

export default PremiumApplication;