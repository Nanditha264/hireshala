import { z } from "zod";

export const updatePersonalInformationSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, {
        error: "First name must be at least 2 characters",
      })
      .max(50, {
        error: "First name must not exceed 50 characters",
      })
      .optional(),

    lastName: z
      .string()
      .trim()
      .min(2, {
        error: "Last name must be at least 2 characters",
      })
      .max(50, {
        error: "Last name must not exceed 50 characters",
      })
      .optional(),

    email: z
      .string()
      .trim()
      .pipe(
        z.email({
          error: "Invalid email address",
        }),
      )
      .optional(),

    contactNumber: z
      .string()
      .regex(/^[6-9]\d{9}$/, {
        error:
          "Contact number must be a valid 10-digit Indian mobile number",
      })
      .optional(),

    college: z
      .string()
      .trim()
      .min(2, {
        error: "College name must be at least 2 characters",
      })
      .max(200, {
        error: "College name must not exceed 200 characters",
      })
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required",
    },
  );

const careerPreferencesSchema = z
  .object({
    preferredCareerDomain: z.enum([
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
      "Others",
    ]),

    preferredJobRole: z.enum([
      "Backend Engineer / SDE-1",
      "Frontend Engineer",
      "Full Stack Developer",
      "Software Engineer",
      "Web Development",
      "Data Analytics",
      "Internet Of Things (IoT)",
      "Cloud Computing",
      "Quantum Computing",
      "AR/VR",
      "Network Engineering",
      "Automotive Engineering",
      "Intellectual Property (IP)",
      "Video Editing",
      "Aerospace Engineering",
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
      "Others",
    ]),

    preferredWorkLocation: z.enum([
      "ONSITE",
      "REMOTE",
      "HYBRID",
      "OPEN_TO_ALL",
    ]),

    availabilityToJoin: z.enum([
      "IMMEDIATELY",
      "WITHIN_A_WEEK",
      "WITHIN_A_MONTH",
      "TWO_TO_THREE_MONTHS",
    ]),
  })
  .strict();

const skillsExperienceSchema = z
  .object({
    technicalSkills: z
      .array(
        z
          .string()
          .trim()
          .min(1, "Skill cannot be empty")
          .max(50, "Skill cannot exceed 50 characters"),
      )
      .min(1, "Please add at least one technical skill")
      .refine(
        (skills) =>
          new Set(
            skills.map((skill) =>
              skill.toLowerCase().trim(),
            ),
          ).size === skills.length,
        {
          message: "Duplicate skills are not allowed",
        },
      ),

    projects: z
      .string()
      .trim()
      .max(
        2000,
        "Project experience cannot exceed 2000 characters",
      )
      .optional(),

    internshipExperience: z
      .string()
      .trim()
      .max(
        1000,
        "Internship experience cannot exceed 1000 characters",
      )
      .optional(),

    linkedin: z
      .string()
      .trim()
      .pipe(
        z.url({
          error: "Invalid LinkedIn URL",
        }),
      )
      .optional()
      .or(z.literal("")),

    github: z
      .string()
      .trim()
      .pipe(
        z.url({
          error: "Invalid GitHub URL",
        }),
      )
      .optional()
      .or(z.literal("")),
  })
  .strict();

const declarationSchema = z
  .object({
    informationAccurate: z.boolean(),

    agreeToTermsAndConditions: z.boolean(),

    consentToPrivacyPolicy: z.boolean(),

    acknowledgeProgramPolicy: z.boolean(),
  })
  .strict();

export const corporateLaunchpadApplicationSchema =
  z
    .object({
      action: z.enum([
        "SAVE_DRAFT",
        "SUBMIT",
      ]),

      careerPreferences:
        careerPreferencesSchema.optional(),

      skillsExperience:
        skillsExperienceSchema.optional(),

      declaration:
        declarationSchema.optional(),
    })
    .strict();