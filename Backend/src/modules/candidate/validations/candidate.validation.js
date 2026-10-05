// TODO: Implement
import { z } from "zod";


export const candidateSignupSchema = z.object({

    firstName: z
        .string()
        .min(2, "First name must be at least 2 characters")
        .max(50, "First name cannot exceed 50 characters")
        .trim(),


    lastName: z
        .string()
        .min(2, "Last name must be at least 2 characters")
        .max(50, "Last name cannot exceed 50 characters")
        .trim(),


    email: z
        .string()
        .email("Invalid email format")
        .trim()
        .toLowerCase(),


    password: z
        .string()
        .min(8, "Password must be at least 8 characters"),


    confirmPassword: z
        .string()

})
.refine(
    (data)=> data.password === data.confirmPassword,
    {
        message:"Passwords do not match",
        path:["confirmPassword"]
    }
);


const addressSchema = z.object({
  addressLine1: z.string().trim().optional(),

  addressLine2: z.string().trim().optional(),

  city: z.string().trim().optional(),

  state: z.string().trim().optional(),

  country: z.string().trim().optional(),

  pincode: z.string().trim().optional(),
});

// PERSONAL
export const personalUpdateSchema =
  z.object({
firstName: z
  .string()
  .min(2)
  .max(50)
  .trim()
  .optional(),

lastName: z
  .string()
  .min(2)
  .max(50)
  .trim()
  .optional(),

    gender: z
      .string()
      .optional(),

    contactNumber: z
      .string()
      .regex(
        /^[6-9]\d{9}$/,
        "Invalid contact number"
      )
      .optional(),

    whatsappNumber: z
      .string()
      .regex(
        /^[6-9]\d{9}$/,
        "Invalid WhatsApp number"
      )
      .optional(),

    dateOfBirth: z
      .string()
      .optional(),

    currentAddress: addressSchema.optional(),

    permanentAddress: z
      .object({
        sameAsCurrent: z.boolean().optional(),

        address: addressSchema.optional(),
      })
      .optional(),
  })
  .strict();


// ACADEMICS
export const academicsUpdateSchema =
  z.object({
    schoolEducation: z
      .object({
        tenth: z
          .object({
            percentageRange: z
              .string()
              .optional(),
          })
          .partial()
          .optional(),

        twelfthOrDiploma: z
          .object({
            type: z
              .string()
              .optional(),

            percentageRange: z
              .string()
              .optional(),
          })
          .partial()
          .optional(),
      })
      .partial()
      .optional(),

    higherEducation: z
      .object({
        collegeName: z
          .string()
          .optional(),

        collegeLocation: z
          .string()
          .optional(),

        degree: z
          .string()
          .optional(),

        branch: z
          .string()
          .optional(),
        
        cgpa: z
          .number()
          .min(0, "CGPA cannot be less than 0")
          .max(10, "CGPA cannot be greater than 10")
          .optional(),

        passingYear: z
          .number()
          .optional(),
      })
      .partial()
      .optional(),

    languages: z
      .array(
        z.object({
          language: z.string(),
          proficiency: z.string(),
        })
      )
      .optional(),
  })
  .strict();


// EXPERIENCE

const experienceItemSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(1, "Company name is required")
    .max(150),

  jobTitle: z
    .string()
    .trim()
    .min(1, "Job title is required")
    .max(150),

  startDate: z.string(),

  endDate: z
    .string()
    .optional(),

  currentlyWorking: z
    .boolean()
    .optional(),
});


export const experienceUpdateSchema =
  z
    .object({

      hasInternshipExperience: z
        .boolean()
        .optional(),

      internshipExperiences: z
        .array(experienceItemSchema)
        .optional(),

      hasFullTimeExperience: z
        .boolean()
        .optional(),

      fullTimeExperiences: z
        .array(experienceItemSchema)
        .optional(),

    })
    .strict();


// PREFERENCES
export const preferencesUpdateSchema = z
  .object({
  preferredJobTypes: z
  .array(z.enum(["Full-Time Job", "Internship", "Both"]))
  .min(1, "Please select at least one opportunity"),

preferredDomains: z
  .array(z.string().trim())
  .min(1, "Please add at least one preferred domain"),

    preferredLocations: z
      .array(z.string().trim())
      .min(1, "Please add at least one preferred location")
      .max(5, "You can select a maximum of 5 locations"),

    preferredRoles: z
      .array(z.string().trim())
      .min(1, "Please add at least one preferred domain"),

    skills: z
      .array(
        z.string()
          .trim()
          .min(1, "Skill cannot be empty")
          .max(50, "Skill cannot exceed 50 characters")
      )
      .min(1, "Please add at least one skill")
      .refine(
        (skills) =>
          new Set(
            skills.map((skill) => skill.toLowerCase().trim())
          ).size === skills.length,
        {
          message: "Duplicate skills are not allowed",
        }
      ),

    workMode: z.enum(
      ["On-site", "Remote", "Hybrid", "Open to all"],
      {
        errorMap: () => ({
          message: "Please select your preferred work mode",
        }),
      }
    ),

    availabilityToJoin: z.enum(
      ["Immediate", "Within a Month", "2-3 Months"],
      {
        errorMap: () => ({
          message: "Please select your availability to join",
        }),
      }
    ),

    willingToRelocate: z.boolean().optional(),
  })
  .strict();