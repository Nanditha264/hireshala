import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Stepper from "../Components/Stepper";
import Header from "../Components/Header";
import SaveAndContinue from "../Components/SaveAndContinue";
import Select from "../../../../components/Common_ui/Select/Select";
import {
  updateCandidatePreferences,
  getCandidateProfile,
} from "../../../../services/candidate/candidateServices";
import { useProfilePercentage } from "../hooks/useProfilePercentage";
import { useFormAutoSave } from "../hooks/useFormAutoSave";
import { useSubmitHandler } from "../hooks/useSubmitHandler";
import { formDataStorage } from "../../../../utils/helper/storageHelper";
import { INDIAN_CITIES } from "../constants/onboarding";

const OPPORTUNITY_OPTIONS = [
  "Internship only",
  "Internship + Fresher Job",
  "Fresher Job only",
  "Experienced Job only",
];

const WORK_MODE_OPTIONS = [
  "Remote",
  "On-site",
  "Hybrid",
  "Open to all",
];

const AVAILABILITY_OPTIONS = [
  "Immediate",
  "Within 15 Days",
  "Within a Month",
  "2-3 Months",
];

const parseRelocateFlag = (val) => {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    const lower = val.trim().toLowerCase();
    if (lower === "true" || lower === "yes") return true;
    if (lower === "false" || lower === "no") return false;
  }
  return null;
};

const mapJobTypeToOption = (val) => {
  if (!val) return "";
  const str = String(val).trim();
  if (OPPORTUNITY_OPTIONS.includes(str)) return str;

  const lower = str.toLowerCase();
  if (lower.includes("internship +") || lower.includes("both")) {
    return "Internship + Fresher Job";
  }
  if (lower.includes("experienced")) {
    return "Experienced Job only";
  }
  if (lower.includes("fresher")) {
    return "Fresher Job only";
  }
  if (lower.includes("internship")) {
    return "Internship only";
  }
  if (lower.includes("full-time") || lower.includes("job")) {
    return "Fresher Job only";
  }
  return str;
};

const mapWorkModeToOption = (val) => {
  if (!val) return "";
  const str = String(val).trim();
  if (WORK_MODE_OPTIONS.includes(str)) return str;

  const lower = str.toLowerCase();
  if (lower.includes("open to all") || lower.includes("all")) return "Open to all";
  if (lower.includes("hybrid")) return "Hybrid";
  if (lower.includes("onsite") || lower.includes("on-site")) return "On-site";
  if (lower.includes("remote")) return "Remote";
  return str;
};

const mapAvailabilityToOption = (val) => {
  if (!val) return "";
  const str = String(val).trim();
  if (!str) return "";
  if (AVAILABILITY_OPTIONS.includes(str)) return str;

  const lower = str.toLowerCase();
  if (lower === "immediate" || lower === "immediately") return "Immediate";
  if (
    lower === "15-days" ||
    lower === "within 15 days" ||
    lower === "within 15 day" ||
    lower.includes("15 day")
  ) {
    return "Within 15 Days";
  }
  if (
    lower === "1-month" ||
    lower === "within a month" ||
    lower === "within 1 month" ||
    lower.includes("within a month") ||
    lower.includes("1 month")
  ) {
    return "Within a Month";
  }
  if (
    lower === "2-months" ||
    lower === "3-months" ||
    lower === "2-3 months" ||
    lower.includes("2-3") ||
    lower.includes("2 months") ||
    lower.includes("3 months")
  ) {
    return "2-3 Months";
  }
  return str;
};

const mapCityToOption = (val) => {
  if (!val) return "";
  const str = String(val).trim();
  if (INDIAN_CITIES.includes(str)) return str;

  const lower = str.toLowerCase();
  const found = INDIAN_CITIES.find((c) => {
    const cLower = c.toLowerCase();
    return (
      cLower === lower ||
      cLower.startsWith(lower) ||
      lower.includes(cLower.split(" ")[0].toLowerCase())
    );
  });
  return found || str;
};

const CareerPreferences = () => {
  const navigate = useNavigate();
  const { percentage, setPercentage } = useProfilePercentage();
  const { isLoading, handleSubmit } = useSubmitHandler();

  const [savedDraft] = useState(() => formDataStorage.get("careerPreferences"));

  const [openToWork, setOpenToWork] = useState(() =>
    typeof savedDraft?.openToWork === "boolean" ? savedDraft.openToWork : true
  );
  const [opportunity, setOpportunity] = useState(() => savedDraft?.opportunity || "");
  const [workMode, setWorkMode] = useState(() => savedDraft?.workMode || "");
  const [role, setRole] = useState(() => savedDraft?.role || "");
  const [location, setLocation] = useState(() =>
    savedDraft?.location ? mapCityToOption(savedDraft.location) : ""
  );
  const [customCity, setCustomCity] = useState(() => savedDraft?.customCity || "");
  const [availabilityToJoin, setAvailabilityToJoin] = useState(() => {
    const savedAvail = savedDraft?.availabilityToJoin ?? savedDraft?.availability;
    return savedAvail ? mapAvailabilityToOption(savedAvail) : "";
  });
  const [willingToRelocate, setWillingToRelocate] = useState(() =>
    parseRelocateFlag(savedDraft?.willingToRelocate ?? savedDraft?.relocate)
  );

  const [errors, setErrors] = useState({
    opportunity: "",
    workMode: "",
    role: "",
    location: "",
    availabilityToJoin: "",
    willingToRelocate: "",
  });

  const clearError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  };

  const availabilityOptions = useMemo(() => {
    if (availabilityToJoin && !AVAILABILITY_OPTIONS.includes(availabilityToJoin)) {
      return [...AVAILABILITY_OPTIONS, availabilityToJoin];
    }
    return AVAILABILITY_OPTIONS;
  }, [availabilityToJoin]);

  // =========================================================
  // LOAD SAVED PREFERENCES
  // =========================================================
  useEffect(() => {
    let isMounted = true;

    const loadPreferencesData = async () => {
      try {
        const res = await getCandidateProfile();
        if (res?.success && isMounted) {
          const c = res.data?.data || res.data || {};
          const prefs = c.preferences || {};

          const rawJobTypes = prefs.preferredJobTypes || prefs.opportunity || [];
          const jobTypeVal = Array.isArray(rawJobTypes) ? rawJobTypes[0] : rawJobTypes;
          if (jobTypeVal) {
            setOpportunity(mapJobTypeToOption(jobTypeVal));
          }

          if (prefs.workMode) {
            setWorkMode(mapWorkModeToOption(prefs.workMode));
          }

          const rawRoles =
            prefs.preferredRoles ||
            prefs.preferredDomains ||
            prefs.domains ||
            prefs.role ||
            [];
          if (Array.isArray(rawRoles) && rawRoles.length) {
            setRole(rawRoles.join(", "));
          } else if (typeof rawRoles === "string" && rawRoles) {
            setRole(rawRoles);
          }

          const rawLocations =
            prefs.preferredLocations ||
            prefs.cities ||
            prefs.location ||
            [];
          const locVal = Array.isArray(rawLocations) ? rawLocations[0] : rawLocations;
          if (locVal) {
            setLocation(mapCityToOption(locVal));
          }
          if (typeof prefs.openToWork === "boolean") {
            setOpenToWork(prefs.openToWork);
          }

          const rawAvailability = prefs.availabilityToJoin ?? prefs.availability;
          if (
            rawAvailability !== undefined &&
            rawAvailability !== null &&
            String(rawAvailability).trim()
          ) {
            setAvailabilityToJoin(mapAvailabilityToOption(rawAvailability));
          } else {
            setAvailabilityToJoin("");
          }

          setWillingToRelocate(parseRelocateFlag(prefs.willingToRelocate));
        }
      } catch (err) {
        console.error("Failed to load candidate preferences from DB:", err);
      }
    };

    void loadPreferencesData();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================================
  // AUTO SAVE TO LOCAL STORAGE
  // =========================================================
  useFormAutoSave("careerPreferences", {
    opportunity,
    workMode,
    role,
    location,
    customCity,
    openToWork,
    availabilityToJoin,
    willingToRelocate,
  });

  // =========================================================
  // FORM SUBMISSION
  // =========================================================
  const onSubmit = async () => {
    const effectiveLocation =
      location === "Other" ? customCity.trim() : (location || "").trim();

    const newErrors = {
      opportunity: opportunity ? "" : "Please choose an opportunity.",
      workMode: workMode ? "" : "Please select your preferred work mode.",
      role: role.trim() ? "" : "Please specify which role you are looking for.",
      location: effectiveLocation ? "" : "Please select or type your current city.",
      availabilityToJoin: "",
      willingToRelocate: "",
    };

    setErrors(newErrors);

    const isValid = Object.values(newErrors).every((msg) => msg === "");
    if (!isValid) return;

    // Map opportunity for backend
    let selectedJobTypes = [opportunity];
    if (opportunity === "Internship only") {
      selectedJobTypes = ["Internship"];
    } else if (opportunity === "Internship + Fresher Job") {
      selectedJobTypes = ["Both"];
    } else if (
      opportunity === "Fresher Job only" ||
      opportunity === "Experienced Job only"
    ) {
      selectedJobTypes = ["Full-Time Job"];
    }

    const roleArr = role
      .split(/[,/]+/)
      .map((r) => r.trim())
      .filter(Boolean);

    const locationArr = effectiveLocation ? [effectiveLocation] : [];

    const preferencesData = {
      preferredJobTypes: selectedJobTypes,
      workMode,
      preferredRoles: roleArr.length ? roleArr : [role.trim()],
      preferredDomains: roleArr.length ? roleArr : [role.trim()],
      preferredLocations: locationArr,
      ...(availabilityToJoin ? { availabilityToJoin } : {}),
      ...(typeof willingToRelocate === "boolean" ? { willingToRelocate } : {}),
      openToWork,
    };

    await handleSubmit(
      () => updateCandidatePreferences(preferencesData),
      {
        message: "Career preferences updated successfully!",
        callback: (data) => {
          const updatedPercentage =
            data?.profileCompletionPercentage || percentage;
          setPercentage(updatedPercentage);
          navigate("/resume-upload");
        },
      }
    );
  };

  return (
    <main className="min-h-screen bg-[#F4F7FB]">
      <Header />

      <div className="mx-auto w-full max-w-[1120px] px-3 py-4 sm:px-6 sm:py-6">
        <Stepper currentStep={3} />

        <section className="rounded-2xl border border-[#D5DAE3] bg-white px-4 py-6 shadow-sm sm:px-8 sm:py-8">
          {/* =================================================
              HEADING
          ================================================= */}
          <div className="flex items-start gap-2.5 sm:items-center sm:gap-3">
            <BriefcaseBusiness
              size={22}
              className="mt-0.5 shrink-0 text-[#20242A]"
            />
            <div>
              <h1 className="text-base font-bold text-[#20242A] sm:text-lg">
                Hiring & Placement Preferences
              </h1>
              <p className="mt-1 text-xs text-[#98A2B3] sm:text-sm">
                Specify your desired job roles, work mode, and opportunity type
              </p>
            </div>
          </div>


          {/* =================================================
              PREFERENCES FORM GRID
          ================================================= */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {/* ROW 1 LEFT: CHOOSE AN OPPORTUNITY */}
            <Select
              label="Choose an opportunity"
              required
              value={opportunity}
              onChange={(val) => {
                setOpportunity(val);
                clearError("opportunity");
              }}
              options={OPPORTUNITY_OPTIONS}
              placeholder="Select an option"
              error={errors.opportunity}
              labelClassName="text-sm font-semibold text-[#20242A]"
            />

            {/* ROW 1 RIGHT: PREFERRED WORK MODE */}
            <Select
              label="Preferred Work Mode"
              required
              value={workMode}
              onChange={(val) => {
                setWorkMode(val);
                clearError("workMode");
              }}
              options={WORK_MODE_OPTIONS}
              placeholder="Select work mode"
              error={errors.workMode}
              labelClassName="text-sm font-semibold text-[#20242A]"
            />

            {/* ROW 2 LEFT: WHICH ROLE ARE YOU LOOKING FOR? */}
            <div>
              <label htmlFor="career-role" className="mb-2 block text-sm font-semibold text-[#20242A]">
                Which role are you looking for? <span className="text-red-500">*</span>
              </label>

              <input
                id="career-role"
                type="text"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  clearError("role");
                }}
                placeholder="e.g. Software Developer, Data Analyst"
                className={`w-full h-12 px-4 rounded-xl border bg-white text-sm text-[#20242A] placeholder-gray-400 outline-none transition focus:border-[#0055FF] focus:ring-2 focus:ring-[#0055FF]/15 ${errors.role ? "border-red-500" : "border-[#D5DAE3]"
                  }`}
              />

              {errors.role && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.role}
                </p>
              )}
            </div>

            {/* ROW 2 RIGHT: CURRENT CITY */}
            <div className="flex flex-col">
              <Select
                label="Current City"
                required
                value={location}
                onChange={(val) => {
                  setLocation(val);
                  if (val !== "Other") {
                    setCustomCity("");
                  }
                  clearError("location");
                }}
                options={INDIAN_CITIES}
                placeholder="Select or type your city"
                searchPlaceholder="Search or type your city name..."
                error={errors.location}
                labelClassName="text-sm font-semibold text-[#20242A]"
                searchable={true}
                creatable={true}
                creatableText="Use"
              />

              {location === "Other" && (
                <div className="mt-2.5">
                  <input
                    type="text"
                    value={customCity}
                    onChange={(e) => {
                      setCustomCity(e.target.value);
                      clearError("location");
                    }}
                    placeholder="Type your city name here..."
                    className={`w-full h-11 px-4 rounded-xl border bg-white text-sm text-[#20242A] placeholder-gray-400 outline-none transition focus:border-[#0055FF] focus:ring-2 focus:ring-[#0055FF]/15 ${
                      errors.location && !customCity.trim()
                        ? "border-red-500"
                        : "border-[#D5DAE3]"
                    }`}
                  />
                  <p className="mt-1 text-[11px] text-gray-500">
                    City list me nahi mil rahi to yahan apna city name type karein.
                  </p>
                </div>
              )}
            </div>

            {/* ROW 3 LEFT: AVAILABILITY TO JOIN */}
            <Select
              label="Availability to Join"
              value={availabilityToJoin}
              onChange={(val) => {
                setAvailabilityToJoin(val);
                clearError("availabilityToJoin");
              }}
              options={availabilityOptions}
              placeholder="Select availability"
              error={errors.availabilityToJoin}
              labelClassName="text-sm font-semibold text-[#20242A]"
            />

            {/* ROW 3 RIGHT: WILLING TO RELOCATE */}
            <div>
              <span className="mb-2 block text-sm font-semibold text-[#20242A]">
                Willing to Relocate
              </span>

              <div
                role="radiogroup"
                aria-label="Willing to Relocate"
                className="grid grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={willingToRelocate === true}
                  onClick={() => {
                    setWillingToRelocate(true);
                    clearError("willingToRelocate");
                  }}
                  className={`h-12 px-4 rounded-xl border text-sm flex items-center gap-2.5 transition-all cursor-pointer ${
                    willingToRelocate === true
                      ? "border-2 border-[#1D61E7] bg-blue-50/50 text-[#1D61E7] font-semibold shadow-2xs"
                      : "border-[#D5DAE3] bg-white hover:bg-slate-50 text-[#475467] font-medium"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                      willingToRelocate === true
                        ? "border-4 border-[#1D61E7] bg-white"
                        : "border border-slate-300 bg-white"
                    }`}
                  />
                  <span>Yes</span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={willingToRelocate === false}
                  onClick={() => {
                    setWillingToRelocate(false);
                    clearError("willingToRelocate");
                  }}
                  className={`h-12 px-4 rounded-xl border text-sm flex items-center gap-2.5 transition-all cursor-pointer ${
                    willingToRelocate === false
                      ? "border-2 border-[#1D61E7] bg-blue-50/50 text-[#1D61E7] font-semibold shadow-2xs"
                      : "border-[#D5DAE3] bg-white hover:bg-slate-50 text-[#475467] font-medium"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                      willingToRelocate === false
                        ? "border-4 border-[#1D61E7] bg-white"
                        : "border border-slate-300 bg-white"
                    }`}
                  />
                  <span>No</span>
                </button>
              </div>

              {errors.willingToRelocate && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.willingToRelocate}
                </p>
              )}
            </div>
          </div>

          {/* =================================================
              OPEN TO WORK? CARD (BOTTOM)
          ================================================= */}
          <div className="mt-6 rounded-2xl border border-[#D5DAE3] bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#EEF4FF] text-[#1D61E7] border border-[#D0E2FF] flex items-center justify-center shrink-0">
                <Check size={20} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#20242A] tracking-tight flex items-center gap-1">
                  <span>Open to Work?</span>
                  <span className="text-[#1D61E7]">*</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#98A2B3] font-normal mt-0.5">
                  Let recruiters know if you&apos;re currently looking for opportunities.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 self-start md:self-center">
              {/* Yes, I'm open */}
              <button
                type="button"
                onClick={() => setOpenToWork(true)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${
                  openToWork
                    ? "border-2 border-[#1D61E7] bg-blue-50/50 text-[#1D61E7] shadow-2xs"
                    : "border-[#D5DAE3] bg-white hover:bg-slate-50 text-[#475467] font-medium"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                    openToWork
                      ? "border-4 border-[#1D61E7] bg-white"
                      : "border border-slate-300 bg-white"
                  }`}
                />
                <span>Yes, I&apos;m open</span>
              </button>

              {/* Not now */}
              <button
                type="button"
                onClick={() => setOpenToWork(false)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5 transition-all cursor-pointer ${
                  !openToWork
                    ? "border-2 border-[#1D61E7] bg-blue-50/50 text-[#1D61E7] font-semibold shadow-2xs"
                    : "border-[#D5DAE3] bg-white hover:bg-slate-50 text-[#475467] font-medium"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                    !openToWork
                      ? "border-4 border-[#1D61E7] bg-white"
                      : "border border-slate-300 bg-white"
                  }`}
                />
                <span>Not now</span>
              </button>
            </div>
          </div>

          {/* =================================================
              SAVE + BACK ACTIONS
          ================================================= */}
          <SaveAndContinue
            onClick={onSubmit}
            onBack={() => navigate("/work-experience")}
            isLoading={isLoading}
          />
        </section>
      </div>
    </main>
  );
};

export default CareerPreferences;
