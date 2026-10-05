import mongoose from "mongoose";

// Supported offer types
export const OFFER_TYPES = Object.freeze({
  JOB: "JOB",
  INTERNSHIP: "INTERNSHIP",
});

// Supported package formats.
export const COMPENSATION_TYPES = Object.freeze({
  LPA: "LPA",
  MONTHLY: "MONTHLY",
});

// for the status
export const OFFER_STATUSES = Object.freeze({
  UNDER_REVIEW: "UNDER_REVIEW",
  ACCEPTED: "ACCEPTED",
  REJECTED: "REJECTED",
  ON_HOLD: "ON_HOLD",
});

// Defines the structure and validation rules for offer documents
const offerSchema = new mongoose.Schema(
  {
 // Identifies whether the offer is for a job or an internship.
    offerType: {
      type: String,
      enum: Object.values(OFFER_TYPES),
      required: [true, "Offer type is required"],
      index: true,
    },

// References to the entities associated with the offer.
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Candidate id is required"],
      index: true,
    },

    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Recruiter id is required"],
      index: true,
    },

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      default: null,
      index: true,
    },

    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      default: null,
      index: true,
    },

// Candidate details captured at the time the offer is created.    
    candidateName: {
      type: String,
      required: [true, "Candidate name is required"],
      trim: true,
      maxlength: 120,
      index: true,
    },

    candidateEmail: {
      type: String,
      required: [true, "Candidate email is required"],
      trim: true,
      lowercase: true,
      maxlength: 160,
      index: true,
    },

    candidateWhatsAppNumber: {
      type: String,
      trim: true,
      default: null,
    },

 // Details of the position being offered to the candidate.   
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
      maxlength: 120,
      index: true,
    },

    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
      maxlength: 100,
      index: true,
    },

// Compensation details for the offered position.    
    compensation: {
      type: Number,
      required: [true, "Compensation is required"],
      min: 0,
    },

    compensationType: {
      type: String,
      enum: Object.values(COMPENSATION_TYPES),
      required: [true, "Compensation type is required"],
    },

// Expected date on which the candidate is scheduled to join.    
    targetDoj: {
      type: Date,
      required: [true, "Target date of joining is required"],
      index: true,
    }, 
    
// Tracks the current lifecycle status of the offer.
    status: {
      type: String,
      enum: Object.values(OFFER_STATUSES),
      default: OFFER_STATUSES.UNDER_REVIEW,
      index: true,
    },

// Company information used here    
    companyName: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "HireShala Partner Company",
    },

// Email content used for sending the offer to the candidate.    
    emailSubject: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    emailHtml: {
      type: String,
      default: "",
    },

    emailText: {
      type: String,
      default: "",
    },

// Timestamps tracking key events in the offer lifecycle.    
    emailSentAt: {
      type: Date,
      default: null,
    },

    reminderSentAt: {
      type: Date,
      default: null,
    },

    acceptedAt: {
      type: Date,
      default: null,
    },

    rejectedAt: {
      type: Date,
      default: null,
    },

 // Stores additional optional data related to the offer
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: undefined,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

offerSchema.index({ 
   recruiterId: 1,
   status: 1, 
   createdAt: -1 
  });
offerSchema.index({
   recruiterId: 1, 
   offerType: 1, 
   createdAt: -1 
  });
offerSchema.index({ 
  candidateName: "text", 
  candidateEmail: "text", 
  role: "text", 
  department: "text" 
});
offerSchema.index({ 
  candidateId: 1,
   jobId: 1 
  }, {
     sparse: true 
    });
offerSchema.index({ candidateId: 1,
   internshipId: 1 }, 
   { sparse: true });

const Offer = mongoose.model("Offer", offerSchema);

export default Offer;

