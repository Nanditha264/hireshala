import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

function mapWorkModeToEnum(mode) {
  if (!mode) return "REMOTE";
  const upper = mode.toUpperCase();
  if (upper.includes("ONSITE") || upper.includes("ON-SITE")) return "ONSITE";
  if (upper.includes("REMOTE")) return "REMOTE";
  if (upper.includes("HYBRID")) return "HYBRID";
  return "OPEN_TO_ALL";
}

function mapAvailabilityToEnum(avail) {
  if (!avail) return "IMMEDIATELY";
  const upper = avail.toUpperCase();
  if (upper.includes("IMMEDIATE")) return "IMMEDIATELY";
  if (upper.includes("WEEK")) return "WITHIN_A_WEEK";
  if (upper.includes("MONTH") && !upper.includes("2") && !upper.includes("3"))
    return "WITHIN_A_MONTH";
  if (upper.includes("2") || upper.includes("3")) return "TWO_TO_THREE_MONTHS";
  return "IMMEDIATELY";
}

async function getCorporateLaunchpadApplication() {
  try {
    const response = await PrivateApi.get(
      "/premium/corporate-launchpad/application",
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function getCorporateLaunchpadStatus() {
  try {
    // The status card is optional, so a failed request must not pop up an error toast.
    const response = await PrivateApi.get("/premium/corporate-launchpad/status", {
      skipToast: true,
    });
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function updateCorporateLaunchpadCareerPreferences(data) {
  try {
    const response = await PrivateApi.patch(
      "/premium/corporate-launchpad/application",
      { action: "SAVE_DRAFT", careerPreferences: data },
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function updateCorporateLaunchpadSkillsExperience(data) {
  try {
    const response = await PrivateApi.patch(
      "/premium/corporate-launchpad/application",
      { action: "SAVE_DRAFT", skillsExperience: data },
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function updateCorporateLaunchpadDeclaration(data) {
  try {
    const response = await PrivateApi.patch(
      "/premium/corporate-launchpad/application",
      { action: "SAVE_DRAFT", declaration: data },
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function submitCorporateLaunchpadApplication(formData, isDraft = false) {
  try {
    const skillsList = formData.skills
      ? formData.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
      : [];

    // Smart parsing for LinkedIn & GitHub URLs
    const linksInput = (formData.links || "").trim();
    const linkParts = linksInput.split(/[\s,]+/).filter(Boolean);

    let linkedinUrl = "";
    let githubUrl = "";

    linkParts.forEach((part) => {
      if (part.toLowerCase().includes("github.com") || part.toLowerCase().includes("github")) {
        githubUrl = part;
      } else if (part.toLowerCase().includes("linkedin.com") || part.toLowerCase().includes("linkedin")) {
        linkedinUrl = part;
      }
    });

    if (!linkedinUrl && !githubUrl && linksInput) {
      if (linksInput.toLowerCase().includes("github")) {
        githubUrl = linksInput;
      } else {
        linkedinUrl = linksInput;
      }
    }

    const payload = {
      action: isDraft ? "SAVE_DRAFT" : "SUBMIT",
      careerPreferences: {
        preferredCareerDomain: formData.careerDomain || "Software Development",
        preferredJobRole: formData.jobRole || "Backend Engineer / SDE-1",
        preferredWorkLocation: mapWorkModeToEnum(formData.workLocation),
        availabilityToJoin: mapAvailabilityToEnum(formData.availability),
      },
      skillsExperience: {
        technicalSkills:
          skillsList.length > 0 ? skillsList : ["Software Engineering"],
        projects: formData.projects || "",
        internshipExperience: formData.experience || "",
        linkedin: linkedinUrl,
        github: githubUrl,
      },
      declaration: {
        informationAccurate: Boolean(formData.declaration1),
        agreeToTermsAndConditions: Boolean(formData.declaration2),
        consentToPrivacyPolicy: Boolean(formData.declaration3),
        acknowledgeProgramPolicy: Boolean(formData.declaration4),
      },
    };

    const response = await PrivateApi.patch(
      "/premium/corporate-launchpad/application",
      payload,
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

export {
  getCorporateLaunchpadApplication,
  getCorporateLaunchpadStatus,
  updateCorporateLaunchpadCareerPreferences,
  updateCorporateLaunchpadSkillsExperience,
  updateCorporateLaunchpadDeclaration,
  submitCorporateLaunchpadApplication,
};
