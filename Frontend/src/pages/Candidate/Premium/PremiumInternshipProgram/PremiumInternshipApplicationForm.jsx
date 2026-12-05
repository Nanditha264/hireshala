import React from "react";
import { useNavigate } from "react-router-dom";
import {getCandidateEmail, getCandidateProfile,
 updateCandidateEmail, updateCandidatePersonal, addPremiumApplication, uploadCandidateResume } from "../../../../services/candidate/candidateServices";
import { ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { PersonalInformationSection } from "./components/PersonalInformationSection";
import { InternshipProgramSection } from "./components/InternshipProgramSection";
import { RoleReadinessSection } from "./components/RoleReadinessSection";
import { DeclarationConsentSection } from "./components/DeclarationConsentSection";

const SKILL_LEVEL_OPTIONS = ["Basic", "Beginner", "Intermediate", "Advanced", "Expert"];
const DEFAULT_DOMAIN = "Web Development";

// Two shapes cover all 6 domains — define each ONCE, reuse by reference.
const LEVEL_PATTERN_A = ["Advanced", "Advanced", "Intermediate", "Intermediate", "Beginner"];

const DOMAIN_SKILLS = {
  "Software Development": { names: ["Java", "C++", "Data Structures", "OOP", "Git"], placeholders: LEVEL_PATTERN_A },
  "Web Development": { names: ["HTML", "CSS", "JavaScript", "React", "Node.js"], placeholders: LEVEL_PATTERN_A },
  "Mobile App Development": { names: ["Java", "Kotlin", "Swift", "Flutter", "React Native"], placeholders: LEVEL_PATTERN_A },
  "Artificial Intelligence (AI)": { names: ["Python", "TensorFlow", "PyTorch", "NLP", "Neural Networks"], placeholders: LEVEL_PATTERN_A },
  "Machine Learning": { names: ["Python", "Scikit-learn", "Pandas", "Statistics", "Model Evaluation"], placeholders: LEVEL_PATTERN_A },
  "Data Science": { names: ["Python", "SQL", "Pandas", "Data Visualization", "Statistics"], placeholders: LEVEL_PATTERN_A },
  "Data Analytics": { names: ["Excel", "SQL", "Tableau", "Power BI", "Python"], placeholders: LEVEL_PATTERN_A },
  "Cloud Computing": { names: ["AWS", "Azure", "Docker", "Kubernetes", "Linux"], placeholders: LEVEL_PATTERN_A },
  "Cyber Security": { names: ["Network Security", "Ethical Hacking", "Cryptography", "Linux", "Firewalls"], placeholders: LEVEL_PATTERN_A },
  "Site Reliability Engineering (SRE)": { names: ["Linux", "Docker", "Kubernetes", "Monitoring", "CI/CD"], placeholders: LEVEL_PATTERN_A },
  "Full Stack Development": { names: ["JavaScript", "React", "Node.js", "MongoDB", "Express"], placeholders: LEVEL_PATTERN_A },
  "Data Administration": { names: ["SQL", "Database Design", "Backup & Recovery", "Performance Tuning", "Oracle/MySQL"], placeholders: LEVEL_PATTERN_A },
  "Product Management": { names: ["Agile/Scrum", "Product Roadmap", "User Research", "Wireframing", "Data Analysis"], placeholders: LEVEL_PATTERN_A },
  "Finance": { names: ["Financial Analysis", "Accounting", "Excel", "Risk Management", "Reporting"], placeholders: LEVEL_PATTERN_A },
  "Sales": { names: ["CRM", "Negotiation", "Lead Generation", "Communication", "B2B Sales"], placeholders: LEVEL_PATTERN_A },
  "Human Resource": { names: ["Recruitment", "Employee Relations", "HR Policies", "Onboarding", "Payroll"], placeholders: LEVEL_PATTERN_A },
  "Business Development": { names: ["Market Research", "Lead Generation", "Networking", "Strategic Planning", "Negotiation"], placeholders: LEVEL_PATTERN_A },
  "Graphic Design": { names: ["Adobe Photoshop", "Adobe Illustrator", "Typography", "Branding", "Layout Design"], placeholders: LEVEL_PATTERN_A },
  "ERP & SAP": { names: ["SAP ERP", "ABAP", "Business Processes", "System Configuration", "Data Migration"], placeholders: LEVEL_PATTERN_A },
  "Oracle Technologies": { names: ["Oracle DB", "PL/SQL", "Oracle Cloud", "Database Admin", "Forms/Reports"], placeholders: LEVEL_PATTERN_A },
  "CRM Management": { names: ["Salesforce", "Customer Service", "Data Entry", "Reporting", "HubSpot"], placeholders: LEVEL_PATTERN_A },
  "Game Development": { names: ["C#", "Unity", "C++", "Unreal Engine", "3D Modeling"], placeholders: LEVEL_PATTERN_A },
  "Animation & VFX": { names: ["Maya", "Blender", "After Effects", "Storyboarding", "Character Rigging"], placeholders: LEVEL_PATTERN_A },
  "Media & Entertainment": { names: ["Video Editing", "Content Creation", "Social Media", "Copywriting", "Premiere Pro"], placeholders: LEVEL_PATTERN_A },
  "Automotive Engineering": { names: ["CAD/CAM", "Thermodynamics", "AutoCAD", "SolidWorks", "Manufacturing"], placeholders: LEVEL_PATTERN_A },
  "Intellectual Property (IP)": { names: ["Patent Drafting", "Trademark Law", "Copyrights", "Legal Research", "IP Strategy"], placeholders: LEVEL_PATTERN_A },
  "UI/UX Design": { names: ["Figma", "Wireframing", "User Research", "Prototyping", "Adobe XD"], placeholders: LEVEL_PATTERN_A },
  "Digital Marketing": { names: ["SEO", "Content Marketing", "Google Ads", "Social Media", "Email Marketing"], placeholders: LEVEL_PATTERN_A },
  "Others": { names: ["Communication", "Problem Solving", "Teamwork", "Adaptability", "Time Management"], placeholders: LEVEL_PATTERN_A },
};

const getDomainSkills = (domain) => DOMAIN_SKILLS[domain] || DOMAIN_SKILLS[DEFAULT_DOMAIN];
const OPTIONS = {
  domain: [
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
  joining: ["Immediate", "With in a week", "With in a Month", "2-3 Months"],
  workMode: ["On-site", "Remote", "Hybrid", "Open to all"],
};

// ── Validators (reused across the generic field map below) ──
const req = (msg) => (v) => (!v?.trim() ? msg : "");

const EMAIL_RE = /^[A-Za-z0-9+.]+@[A-Za-z0-9.-]+\.(com|in)$/i;
const validateEmail = (v) => {
  if (!v) return "Email is required";

  const trimmed = v.trim();

  // Basic format and special character check (only + and . allowed in local part)
  const basicFormat = /^[A-Za-z0-9+.]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i;

  if (!basicFormat.test(trimmed)) {
    return "Enter a valid email address (no special characters except + and .)";
  }

  // Check TLD
  if (!EMAIL_RE.test(trimmed)) {
    return "Email must end in .com or .in";
  }

  return "";
};

const validateMobile = (v) => {
  if (!v) return "Mobile number is required";
  if (v.length !== 10 || !/^\d{10}$/.test(v)) return "Mobile number must be exactly 10 digits";
  return "";
};

const validateGradYear = (v) => {
  if (!v) return "Graduation year is required";
  if (!/^\d{4}$/.test(v)) return "Enter a valid 4-digit year";
  const y = Number.parseInt(v, 10);
  return y < 2020 || y > 2032 ? "Enter a realistic graduation year" : "";
};

const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;
const validateUrl = (v) => {
  if (!v) return "";
  return URL_RE.test(v) ? "" : "Enter a valid URL";
};

// ── Field registry: value, validator, optional input-formatter, optional default ──
const FIELDS = {
  fullName: { validate: req("Full name is required"), default: "" },
  email: { validate: validateEmail, default: "" },
  mobile: { validate: validateMobile, format: (v) => v.replace(/\D/g, "").slice(0, 10), default: "" },
  college: { validate: req("College / University is required"), default: "" },
  gradYear: { validate: validateGradYear, format: (v) => v.replace(/\D/g, "").slice(0, 4), default: "" },
  degree: { validate: req("Degree is required"), default: "" },
  location: { validate: req("Preferred location is required"), default: "" },
  projectExp: { validate: req("Project experience is required"), default: "" },
  prevIntern: { validate: req("Previous internship experience is required"), default: "" },
  motivation: { validate: req("Motivation statement is required"), default: "" },
  portfolio: { validate: validateUrl, default: "" },
  github: { validate: validateUrl, default: "" },
  linkedin: { validate: validateUrl, default: "" },
};
const initialValues = Object.fromEntries(Object.entries(FIELDS).map(([k, f]) => [k, f.default]));

// ── Extractors for fetching application data (reduces cognitive complexity) ──
const extractContactInfo = (emailRes) => {
  return (emailRes.success && emailRes.data?.data?.email)
    ? emailRes.data.data.email
    : "";
};

const extractLocation = (loc) => {
  if (Array.isArray(loc)) return loc.filter(Boolean).join(", ");

  if (loc && typeof loc === "object") {
    return [loc.city, loc.state, loc.country]
      .filter(Boolean)
      .join(", ");
  }

  return loc || "";
};

const unwrapCandidateProfile = (response) => {
  let profile = response?.data ?? response;

  if (profile?.data) {
    profile = profile.data;
  }

  if (profile?.candidate) {
    profile = profile.candidate;
  }

  if (profile?.profile) {
    profile = profile.profile;
  }

  if (profile?.user && !profile.firstName && !profile.lastName) {
    profile = {
      ...profile.user,
      ...profile,
    };
  }

  return profile || {};
};


const parsePersonalInfo = (info, fetchedEmail) => {
  const personalInfo = info?.personalInformation || info || {};

  const firstName =
    personalInfo.firstName || personalInfo.first_name || "";

  const lastName =
    personalInfo.lastName || personalInfo.last_name || "";

  const fullName =
    personalInfo.fullName ||
    personalInfo.name ||
    `${firstName} ${lastName}`.trim();

  const email = personalInfo.email || fetchedEmail || "";

  const mobile =
    personalInfo.contactNumber ||
    personalInfo.mobile ||
    personalInfo.phone ||
    "";

  return {
    contact: {
      email,
      mobile: String(mobile).replace(/\D/g, "").slice(-10),
    },
    values: {
      fullName,
      email,
      mobile: String(mobile).replace(/\D/g, "").slice(-10),
      college:
        personalInfo.college ||
        personalInfo.collegeName ||
        personalInfo.university ||
        "",
      gradYear: personalInfo.graduationYear
        ? String(personalInfo.graduationYear)
        : personalInfo.gradYear
          ? String(personalInfo.gradYear)
          : "",
      degree:
        personalInfo.degree ||
        personalInfo.education ||
        "",
      location: extractLocation(
        personalInfo.preferredLocation || personalInfo.location
      ),
    },
  };
};

const validateApplication = (values, domain, joining, workMode, currentSkills, skills, consents, FIELDS) => {
  const fieldErrors = Object.fromEntries(Object.keys(FIELDS).map((k) => [k, FIELDS[k].validate(values[k])]));
  const domErr = domain ? "" : "Please select a domain";
  const joinErr = joining ? "" : "Please select joining availability";
  const workErr = workMode ? "" : "Please select work mode";
  const skErrors = Object.fromEntries(currentSkills.names.map((s) => [s, skills[s] ? "" : "Required"]));
  const allConsented = consents.length === 3 && consents.every(Boolean);

  const hasError = Object.values(fieldErrors).some(Boolean) || !!domErr || !!joinErr || !!workErr || Object.values(skErrors).some(Boolean) || !allConsented;

  return { fieldErrors, domErr, joinErr, workErr, skErrors, consentError: allConsented ? "" : "Please accept all declarations to continue", hasError };
};

const buildApplicationPayloads = (domain, joining, workMode, currentSkills, skills, values, consents) => {
  const JOINING_MAP = { "Immediate": "IMMEDIATELY", "With in a week": "WITHIN_A_WEEK", "With in a Month": "WITHIN_A_MONTH", "2-3 Months": "TWO_TO_THREE_MONTHS" };
  const WORKMODE_MAP = { "On-site": "ONSITE", "Remote": "REMOTE", "Hybrid": "HYBRID", "Open to all": "OPEN_TO_ALL" };

  return {
    programPayload: {
      internshipProgramSelection: {
        internshipProgram: "PREMIUM_INTERNSHIP_PROGRAM",
        preferredDomain: domain,
        preferredBatch: "JULY_2025",
        joiningAvailability: JOINING_MAP[joining],
        preferredWorkMode: WORKMODE_MAP[workMode]
      }
    },
    readinessPayload: {
      roleReadiness: {
        skillProficiencies: currentSkills.names.filter(skill => skills[skill]).map(skill => ({ skill, proficiency: skills[skill].toUpperCase() })),
        projectExperience: values.projectExp,
        previousInternshipExperience: values.prevIntern,
        portfolio: values.portfolio || "",
        github: values.github || "",
        linkedin: values.linkedin || "",
        motivationStatement: values.motivation || "",
      }
    },
    declPayload: {
      declaration: {
        informationAccurate: consents[0],
        agreeToTermsAndConditions: consents[1],
        consentToPrivacyPolicy: consents[2],
      }
    }
  };
};

export default function PremiumInternshipApplicationForm() {
  const navigate = useNavigate();
  const isSubmittingRef = React.useRef(false);

  const handleSaveAsDraft = async () => {
    const draftData = {
      values,
      domain,
      joining,
      workMode,
      skills,
      consents,
    };

    const otherPromises = [];
    if (values.email !== originalContact.email && values.email && !errors.email) {
      otherPromises.push(updateCandidateEmail({ newEmail: values.email }));
    }
    if (values.mobile !== originalContact.mobile && values.mobile && !errors.mobile) {
      otherPromises.push(updateCandidatePersonal({ contactNumber: values.mobile }));
    }
    if (resumeLink) {
      otherPromises.push(uploadCandidateResume(resumeLink));
    }

    setIsSavingDraft(true);
    try {
      localStorage.setItem("premiumInternshipDraft", JSON.stringify(draftData));

      if (otherPromises.length > 0) {
        await Promise.all(otherPromises);
      }

      toast.success("Draft saved successfully. You can continue completing the application.");
    } catch (error) {
      console.error("Draft Submission Error:", error);
      toast.error("An error occurred while saving your draft.");
    } finally {
      setIsSavingDraft(false);
    }
  };


React.useEffect(() => {
  window.scrollTo(0, 0);

  const fetchApplication = async () => {
    try {
      const [profileRes, emailRes] = await Promise.all([
        getCandidateProfile(),
        getCandidateEmail(),
      ]);

      const profile = unwrapCandidateProfile(profileRes);

      const fetchedEmail =
        extractContactInfo(emailRes) ||
        profile.email ||
        profile.user?.email ||
        "";

      const { contact, values: baseValues } = parsePersonalInfo(
        profile,
        fetchedEmail
      );

      setOriginalContact(contact);
      setValues((prev) => ({ ...prev, ...baseValues }));

      const currentCandidateId =
        profile._id || profile.id || profile.candidateId || "";

      const currentEmail = (baseValues.email || fetchedEmail)
        .trim()
        .toLowerCase();

      const draftStr = localStorage.getItem("premiumInternshipDraft");

      if (draftStr) {
        try {
          const draft = JSON.parse(draftStr);

          const draftEmail = (
            draft.values?.email ||
            draft.email ||
            ""
          )
            .trim()
            .toLowerCase();

          const sameCandidate =
            Boolean(currentCandidateId) &&
            Boolean(draft.candidateId) &&
            String(currentCandidateId) === String(draft.candidateId);

          const sameEmail =
            Boolean(currentEmail) &&
            Boolean(draftEmail) &&
            currentEmail === draftEmail;

          if (sameCandidate || sameEmail) {
            if (draft.values) {
              const normalizedDraftValues = Object.fromEntries(
                Object.entries(draft.values).map(([key, value]) => [
                  key,
                  typeof value === "string" &&
                  value.trim().toUpperCase() === "N/A"
                    ? ""
                    : value,
                ])
              );

              setValues((prev) => ({
                ...prev,
                ...normalizedDraftValues,
              }));
            }

            if (draft.domain) setDomain(draft.domain);
            if (draft.joining) setJoining(draft.joining);
            if (draft.workMode) setWorkMode(draft.workMode);
            if (draft.skills) {
              setSkills((prev) => ({ ...prev, ...draft.skills }));
            }
            if (Array.isArray(draft.consents)) {
              setConsents(draft.consents.slice(0, 3));
            }
          }
        } catch (error) {
          console.error("Failed to parse application draft:", error);
        }
      }
    } catch (error) {
      console.error("Failed to fetch candidate profile:", error);
      toast.error(
        "Could not fetch your profile. Please check your connection and refresh."
      );
    }
  };

  void fetchApplication();
}, []);


  const [isEditingContact, setIsEditingContact] = React.useState(false);
  const [originalContact, setOriginalContact] = React.useState({ email: "", mobile: "" });
  const [resumeLink, setResumeLink] = React.useState("");

  const handleEmailUpdate = async () => {
    if (values.email === originalContact.email || errors.email || !values.email) return false;
    try {
      const res = await updateCandidateEmail({ newEmail: values.email });
      if (!res.success) throw new Error(res.message || "Failed to update email");
      setOriginalContact(prev => ({ ...prev, email: values.email }));
      return true;
    } catch (e) {
      const msg = e.message || "Failed to update email";
      setErrors(er => ({ ...er, email: msg }));
      toast.error(msg);
      throw e;
    }
  };

  const handleMobileUpdate = async () => {
    if (values.mobile === originalContact.mobile || errors.mobile || !values.mobile) return false;
    try {
      const res = await updateCandidatePersonal({ contactNumber: values.mobile });
      if (!res.success) throw new Error(res.message || "Failed to update mobile number");
      setOriginalContact(prev => ({ ...prev, mobile: values.mobile }));
      return true;
    } catch (e) {
      const msg = e.message || "Failed to update mobile number";
      setErrors(er => ({ ...er, mobile: msg }));
      toast.error(msg);
      throw e;
    }
  };

  const handleEditProfileToggle = async () => {
    if (!isEditingContact) {
      setIsEditingContact(true);
      return;
    }

    try {
      const emailUpdated = await handleEmailUpdate();
      const mobileUpdated = await handleMobileUpdate();

      if (emailUpdated && mobileUpdated) toast.success("Email and Mobile number updated successfully");
      else if (emailUpdated) toast.success("Email updated successfully");
      else if (mobileUpdated) toast.success("Mobile number updated successfully");
      
      setIsEditingContact(false);
    } catch (error) {
      // Error is handled in the individual functions, we just prevent toggle
      console.log(error)
    }
  };

  // ── Generic text-field state: covers Personal Info + Assessment + Links ──
  const [values, setValues] = React.useState(initialValues);
  const [errors, setErrors] = React.useState({});
  const handleChange = (name) => (e) => {
    const raw = e.target.value;
    const val = FIELDS[name].format ? FIELDS[name].format(raw) : raw;
    setValues((v) => ({ ...v, [name]: val }));
    setErrors((er) => (er[name] ? { ...er, [name]: FIELDS[name].validate(val) } : er));
  };
  const handleBlur = (name) => (e) => setErrors((er) => ({ ...er, [name]: FIELDS[name].validate(e.target.value) }));

  // ── Program dropdowns ──
  const [domain, setDomain] = React.useState(""); const [domainError, setDomainError] = React.useState("");
  const [joining, setJoining] = React.useState(""); const [joiningError, setJoiningError] = React.useState("");
  const [workMode, setWorkMode] = React.useState(""); const [workModeError, setWorkModeError] = React.useState("");



  // ── Skill proficiency dropdowns ──
  const [skills, setSkills] = React.useState(
    Object.fromEntries(getDomainSkills(DEFAULT_DOMAIN).names.map((s) => [s, ""]))
  );
  const [skillErrors, setSkillErrors] = React.useState({});
  const currentSkills = getDomainSkills(domain); // domain state is declared just above this block



  const [consents, setConsents] = React.useState([false, false, false]);
  const [consentError, setConsentError] = React.useState("");
  const toggleConsent = (i) => { setConsents((p) => p.map((c, idx) => (idx === i ? !c : c))); if (consentError) setConsentError(""); };



  const [isSavingDraft, setIsSavingDraft] = React.useState(false);
  const [isSubmittingApplication, setIsProceedingToPayment] = React.useState(false);
  const [isApplicationSubmitted, setIsApplicationSubmitted] = React.useState(false);

  const completeApplicationSubmission = async ({ showSuccessToast = true } = {}) => {
    try {
      localStorage.removeItem("premiumInternshipDraft");
      localStorage.setItem("internshipProgramEnrolled", "true");
    } catch (storageError) {
      console.error("Failed to update enrollment storage:", storageError);
    }

    setIsApplicationSubmitted(true);
    if (showSuccessToast) {
      toast.success("Internship application submitted successfully!");
    }

    try {
      await navigate("/student/internship-program/enrolled", { replace: true });
    } catch (navigationError) {
      console.error("Failed to navigate to enrollment dashboard:", navigationError);
    }
  };

  const isAlreadySubmittedMessage = (message) =>
    /already\s+been\s+submitted/i.test(String(message || ""));

  const handleSaveAndContinue = async () => {
    if (isSubmittingRef.current || isApplicationSubmitted) {
      return;
    }

    const valRes = validateApplication(values, domain, joining, workMode, currentSkills, skills, consents, FIELDS);
    
    setErrors(valRes.fieldErrors);
    setDomainError(valRes.domErr); setJoiningError(valRes.joinErr); setWorkModeError(valRes.workErr);
    setSkillErrors(valRes.skErrors);
    setConsentError(valRes.consentError);

    if (valRes.hasError) {
      toast.error("Please fill all required fields correctly before proceeding.");
      return;
    }

    isSubmittingRef.current = true;

    const { programPayload, readinessPayload, declPayload } = buildApplicationPayloads(domain, joining, workMode, currentSkills, skills, values, consents);

    const collectivePayload = {
      action: "SUBMIT",
      internshipProgramSelection: programPayload.internshipProgramSelection,
      roleReadiness: readinessPayload.roleReadiness,
      declaration: declPayload.declaration
    };

    const otherPromises = [];
    if (values.email !== originalContact.email) {
      otherPromises.push(updateCandidateEmail({ newEmail: values.email }));
    }
    if (values.mobile !== originalContact.mobile) {
      otherPromises.push(updateCandidatePersonal({ contactNumber: values.mobile }));
    }
    if (resumeLink) {
      otherPromises.push(uploadCandidateResume(resumeLink));
    }

    let didCompleteSubmission = false;
    setIsProceedingToPayment(true);
    try {
      // Persist profile/contact/resume changes first. Do not submit the
      // application if one of these required profile updates fails.
      if (otherPromises.length > 0) {
        const results = await Promise.all(otherPromises);
        const failedResult = results.find((result) => result && result.success === false);
        if (failedResult) {
          throw new Error(
            failedResult.message || "Failed to update profile information",
          );
        }
      }

      // Payment is completed in EnrollmentModal. This request submits only
      // the complete application sections required by the backend.
      const res = await addPremiumApplication(collectivePayload);
      if (!res.success) {
        if (isAlreadySubmittedMessage(res.message || res.error?.message)) {
          didCompleteSubmission = true;
          await completeApplicationSubmission({ showSuccessToast: false });
          return;
        }
        throw new Error(res.message || "Failed to submit application");
      }

      didCompleteSubmission = true;
      await completeApplicationSubmission({ showSuccessToast: true });
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message;
      if (isAlreadySubmittedMessage(errorMessage)) {
        didCompleteSubmission = true;
        await completeApplicationSubmission({ showSuccessToast: false });
        return;
      }
      console.error("Submission Error:", error);
      toast.error("An error occurred while submitting your application.");
    } finally {
      if (!didCompleteSubmission) {
        isSubmittingRef.current = false;
      }
      setIsProceedingToPayment(false);
    }
  };

  return (
    <div className="w-full bg-white min-h-full">
      <main className="max-w-[1300px] mx-auto px-4 sm:px-6 pt-6 pb-16 flex flex-col gap-[31px] w-full">
        {/*
          Mobile (< lg): compact title block just below the header.
        */}
        <div className="lg:hidden w-full flex items-center">
          <div className="flex flex-col gap-2 w-full">
            <h1 className="font-inter font-bold text-[16px] leading-[36px] tracking-[0px] text-[rgba(1,44,149,1)] m-0">Premium Internship Program</h1>
            <div className="w-[244px] max-w-full h-[30px] opacity-100">
              <p className="font-inter font-normal text-[12px] leading-[15px] tracking-[0px] align-middle text-[#64748B] m-0">Kickstart your career with industry-ready skills and real-world experience.</p>
            </div>
          </div>
        </div>

        {/* Desktop (lg+): original larger title block */}
        <div className="hidden lg:flex flex-col gap-1">
          <h1 className="font-inter font-bold text-[26px] sm:text-[32px] leading-tight sm:leading-[36px] text-[rgba(1,44,149,1)] m-0">Premium Internship Program</h1>
          <p className="font-inter font-normal text-[16px] leading-6 text-[#64748B]">Kickstart your career with industry-ready skills and real-world experience.</p>
        </div>

        <PersonalInformationSection
          values={values} errors={errors}
          handleChange={handleChange} handleBlur={handleBlur}
          isEditingContact={isEditingContact} handleEditProfileToggle={handleEditProfileToggle}
          onResumeSelect={setResumeLink}
        />

        <InternshipProgramSection
          domain={domain} setDomain={setDomain} domainError={domainError} setDomainError={setDomainError}
          OPTIONS={OPTIONS} getDomainSkills={getDomainSkills} setSkills={setSkills} setSkillErrors={setSkillErrors}
          joining={joining} setJoining={setJoining} joiningError={joiningError} setJoiningError={setJoiningError}
          workMode={workMode} setWorkMode={setWorkMode} workModeError={workModeError} setWorkModeError={setWorkModeError}
        />

        <RoleReadinessSection
          values={values} errors={errors} handleChange={handleChange} handleBlur={handleBlur}
          skills={skills} setSkills={setSkills} skillErrors={skillErrors} setSkillErrors={setSkillErrors}
          currentSkills={currentSkills} SKILL_LEVEL_OPTIONS={SKILL_LEVEL_OPTIONS}
        />

        <DeclarationConsentSection
          consents={consents} toggleConsent={toggleConsent} consentError={consentError}
        />

        <div className="flex flex-row flex-wrap items-center justify-center sm:justify-between gap-3 sm:gap-4 pt-2">
          <button type="button" onClick={handleSaveAsDraft} disabled={isSavingDraft || isSubmittingApplication || isApplicationSubmitted} className="flex items-center justify-center gap-2 px-5 sm:px-6 h-[46px] sm:h-[53px] rounded-xl border-2 border-[#003EA8] cursor-pointer whitespace-nowrap hover:bg-gray-50 disabled:opacity-50">
            {isSavingDraft && <Loader2 size={18} className="animate-spin text-[#003EA8]" />}
            <span className="font-inter font-semibold text-[14px] sm:text-[18px] text-[#003EA8]">{isSavingDraft ? "Saving..." : "Save as Draft"}</span>
          </button>
          <button type="button" onClick={handleSaveAndContinue} disabled={isSavingDraft || isSubmittingApplication || isApplicationSubmitted} className="flex items-center justify-center gap-2 px-5 sm:px-6 h-[46px] sm:h-[53px] rounded-xl bg-gradient-to-b from-[#003996] to-[#005DF6] hover:from-[#002e7a] hover:to-[#004bb5] cursor-pointer whitespace-nowrap disabled:opacity-50">
            {isSubmittingApplication ? (
              <>
                <Loader2 size={18} className="animate-spin text-white" />
                <span className="font-inter font-semibold text-[14px] sm:text-[18px] text-white">Processing...</span>
              </>
            ) : (
              <>
                <span className="font-inter font-semibold text-[14px] sm:text-[18px] text-white">
                  {isApplicationSubmitted ? "Application Submitted" : "Submit Application"}
                </span>
                {!isApplicationSubmitted && <ArrowRight size={16} className="text-white sm:w-[18px] sm:h-[18px]" />}
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}

