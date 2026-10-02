import { useEffect, useState, useRef } from "react";
import { BriefcaseBusiness, X, ChevronDown } from "lucide-react";

import Stepper from "../Components/Stepper";
import Header from "../Components/Header";
import SaveAndContinue from "../Components/SaveAndContinue";
import { useNavigate } from "react-router-dom";
import { updateCandidatePreferences, getCandidateProfile } from "../../../../services/candidate/candidateServices";
import { useProfilePercentage } from "../hooks/useProfilePercentage";
import { useFormAutoSave } from "../hooks/useFormAutoSave";
import { useSubmitHandler } from "../hooks/useSubmitHandler";
import { formDataStorage } from "../../../../utils/helper/storageHelper";
import Select from "../../../../components/Common_ui/Select/Select";

const CareerPreferences = () => {
  const navigate = useNavigate();
  const { percentage, setPercentage } = useProfilePercentage();
  const { isLoading, handleSubmit } = useSubmitHandler();

  const dropdownRef = useRef(null);
  const workModeDropdownRef = useRef(null);
  const [isOpportunityOpen, setIsOpportunityOpen] = useState(false);
  const [isWorkModeOpen, setIsWorkModeOpen] = useState(false);
  const [opportunity, setOpportunity] = useState([]);
  const [workMode, setWorkMode] = useState([]);
  const [availability, setAvailability] = useState("");
  const [relocate, setRelocate] = useState(false);

  const [cityInput, setCityInput] = useState("");
  const [cities, setCities] = useState([]);

  const [domainInput, setDomainInput] = useState("");
  const [domains, setDomains] = useState([]);

  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([]);

  // =========================================================
  // VALIDATION ERRORS
  // =========================================================

  const [errors, setErrors] = useState({
    opportunity: "",
    workMode: "",
    cities: "",
    availability: "",
    domains: "",
    skills: "",
  });

  // =========================================================
  // LOAD SAVED DATA
  // =========================================================

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpportunityOpen(false);
      }
      if (workModeDropdownRef.current && !workModeDropdownRef.current.contains(event.target)) {
        setIsWorkModeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const normalizeOpportunity = (val) => {
    if (Array.isArray(val)) return val;
    if (val === "both") return ["internship", "job"];
    if (val === "internship") return ["internship"];
    if (val === "job") return ["job"];
    if (val) return [val];
    return [];
  };

  const normalizeWorkMode = (val) => {
    if (Array.isArray(val)) return val;
    if (typeof val === "string" && val) {
      const lower = val.toLowerCase();
      const result = [];
      if (lower.includes("remote")) result.push("remote");
      if (lower.includes("onsite") || lower.includes("on-site")) result.push("onsite");
      if (lower.includes("hybrid")) result.push("hybrid");
      return result.length > 0 ? result : [val];
    }
    return [];
  };

  useEffect(() => {
    let isMounted = true;

    const loadPreferencesData = async () => {
      try {
        const res = await getCandidateProfile();
        if (res?.success && isMounted) {
          const c = res.data?.data || res.data || {};
          const prefs = c.preferences || {};

          const rawJobTypes = prefs.preferredJobTypes || prefs.opportunity || [];
          const rawWorkMode = prefs.workMode || prefs.preferredWorkModes || [];
          const rawAvailability = prefs.availabilityToJoin || prefs.availability || "";
          const rawRelocate = prefs.willingToRelocate !== undefined ? Boolean(prefs.willingToRelocate) : false;
          const rawCities = prefs.preferredLocations || prefs.cities || [];
          const rawDomains = prefs.preferredDomains || prefs.preferredRoles || prefs.domains || [];
          const rawSkills = prefs.skills || [];

          if (rawJobTypes.length > 0) setOpportunity(normalizeOpportunity(rawJobTypes));
          if (rawWorkMode) setWorkMode(normalizeWorkMode(rawWorkMode));
          if (rawAvailability) setAvailability(rawAvailability);
          setRelocate(rawRelocate);
          if (rawCities.length > 0) setCities(rawCities);
          if (rawDomains.length > 0) setDomains(rawDomains);
          if (rawSkills.length > 0) setSkills(rawSkills);
        }
      } catch (err) {
        console.error("Failed to load candidate preferences from DB:", err);
      }
    };

    const savedData = formDataStorage.get("careerPreferences");
    if (savedData) {
      try {
        const data = savedData;
        if (data.opportunity) setOpportunity(normalizeOpportunity(data.opportunity));
        if (data.workMode) setWorkMode(normalizeWorkMode(data.workMode));
        if (data.availability) setAvailability(data.availability);
        if (data.relocate !== undefined) setRelocate(data.relocate);
        if (Array.isArray(data.cities) && data.cities.length) setCities(data.cities);
        if (Array.isArray(data.domains) && data.domains.length) setDomains(data.domains);
        if (Array.isArray(data.skills) && data.skills.length) setSkills(data.skills);
      } catch (error) {
        console.error("Failed to load career preferences from localStorage:", error);
      }
    }

    loadPreferencesData();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================================
  // AUTO SAVE
  // =========================================================
  useFormAutoSave("careerPreferences", {
    opportunity,
    workMode,
    availability,
    relocate,
    cities,
    domains,
    skills,
  });

  // =========================================================
  // CLEAR ERROR
  // =========================================================

  const clearError = (field) => {
    setErrors((prev) =>
      prev[field]
        ? {
            ...prev,
            [field]: "",
          }
        : prev,
    );
  };

  const toggleOpportunity = (optionId) => {
    setOpportunity((prev) => {
      const current = Array.isArray(prev) ? [...prev] : normalizeOpportunity(prev);
      let updated;
      if (optionId === "both") {
        if (current.includes("internship") && current.includes("job")) {
          updated = [];
        } else {
          updated = ["internship", "job"];
        }
      } else {
        if (current.includes(optionId)) {
          updated = current.filter((id) => id !== optionId);
        } else {
          updated = [...current, optionId];
        }
      }
      clearError("opportunity");
      return updated;
    });
  };

  const getOpportunityDisplayText = () => {
    const arr = Array.isArray(opportunity) ? opportunity : normalizeOpportunity(opportunity);
    const hasInternship = arr.includes("internship");
    const hasJob = arr.includes("job") || arr.includes("full-time job");

    if (hasInternship && hasJob) return "Internship, Full-Time Job";
    if (hasInternship) return "Internship";
    if (hasJob) return "Full-Time Job";
    return "Select an option";
  };

  const toggleWorkMode = (optionId) => {
    setWorkMode((prev) => {
      const current = Array.isArray(prev) ? [...prev] : normalizeWorkMode(prev);
      let updated;
      if (current.includes(optionId)) {
        updated = current.filter((id) => id !== optionId);
      } else {
        updated = [...current, optionId];
      }
      clearError("workMode");
      return updated;
    });
  };

  const getWorkModeDisplayText = () => {
    const arr = Array.isArray(workMode) ? workMode : normalizeWorkMode(workMode);
    const labels = [];
    if (arr.includes("remote")) labels.push("Remote");
    if (arr.includes("onsite")) labels.push("On-site");
    if (arr.includes("hybrid")) labels.push("Hybrid");

    if (labels.length > 0) return labels.join(", ");
    return "Select an option";
  };

  // =========================================================
  // ADD CITY
  // =========================================================

  const addCity = () => {
    const value = cityInput.trim();

    if (!value) {
      setErrors((prev) => ({ ...prev, cities: "City cannot be empty" }));
      return;
    }

    if (value.length < 2) {
      setErrors((prev) => ({
        ...prev,
        cities: "City must be at least 2 characters",
      }));
      return;
    }

    if (cities.length >= 5) {
      setErrors((prev) => ({ ...prev, cities: "Maximum 5 locations allowed" }));
      return;
    }

    if (cities.includes(value)) {
      setErrors((prev) => ({ ...prev, cities: "This city is already added" }));
      return;
    }

    setCities([...cities, value]);
    setCityInput("");
    clearError("cities");
  };

  // =========================================================
  // ADD DOMAIN
  // =========================================================

  const addDomain = () => {
    const value = domainInput.trim();

    if (!value) {
      setErrors((prev) => ({ ...prev, domains: "Domain cannot be empty" }));
      return;
    }

    if (value.length < 2) {
      setErrors((prev) => ({
        ...prev,
        domains: "Domain must be at least 2 characters",
      }));
      return;
    }

    if (domains.includes(value)) {
      setErrors((prev) => ({
        ...prev,
        domains: "This domain is already added",
      }));
      return;
    }

    setDomains([...domains, value]);
    setDomainInput("");
    clearError("domains");
  };

  // =========================================================
  // ADD SKILL
  // =========================================================

  const addSkill = () => {
    const value = skillInput.trim();

    if (!value) {
      setErrors((prev) => ({ ...prev, skills: "Skill cannot be empty" }));
      return;
    }

    if (value.length < 2) {
      setErrors((prev) => ({
        ...prev,
        skills: "Skill must be at least 2 characters",
      }));
      return;
    }

    if (value.length > 50) {
      setErrors((prev) => ({
        ...prev,
        skills: "Skill cannot exceed 50 characters",
      }));
      return;
    }

    if (skills.includes(value)) {
      setErrors((prev) => ({ ...prev, skills: "This skill is already added" }));
      return;
    }

    setSkills([...skills, value]);
    setSkillInput("");
    clearError("skills");
  };

  // =========================================================
  // REMOVE CITY
  // =========================================================

  const removeCity = (city) => {
    setCities(cities.filter((item) => item !== city));
  };

  // =========================================================
  // REMOVE DOMAIN
  // =========================================================

  const removeDomain = (domain) => {
    setDomains(domains.filter((item) => item !== domain));
  };

  // =========================================================
  // REMOVE SKILL
  // =========================================================

  const removeSkill = (skill) => {
    setSkills(skills.filter((item) => item !== skill));
  };

  // =========================================================
  // VALIDATE + SUBMIT
  // =========================================================

  const onSubmit = async () => {
    const oppArr = Array.isArray(opportunity) ? opportunity : normalizeOpportunity(opportunity);
    const hasOpportunity = oppArr.length > 0;

    const workModeArr = Array.isArray(workMode) ? workMode : normalizeWorkMode(workMode);
    const hasWorkMode = workModeArr.length > 0;

    const newErrors = {
      opportunity: hasOpportunity ? "" : "Please choose an opportunity.",
      workMode: hasWorkMode ? "" : "Please select a preferred work mode.",
      cities: cities.length > 0 ? "" : "Please add at least one city.",
      availability: availability
        ? ""
        : "Please select your availability to join.",
      domains: domains.length > 0 ? "" : "Please add at least one domain.",
      skills: skills.length > 0 ? "" : "Please add at least one skill.",
    };

    setErrors(newErrors);

    const isValid = Object.values(newErrors).every((msg) => msg === "");

    if (!isValid) return;

    // Prepare career preferences data in the format expected by backend
    const availabilityMap = {
      immediate: "Immediate",
      "1-month": "Within a Month",
      "2-months": "2-3 Months",
      "3-months": "2-3 Months",
    };

    let selectedJobTypes = ["Both"];
    if (oppArr.includes("internship") && oppArr.includes("job")) {
      selectedJobTypes = ["Both"];
    } else if (oppArr.includes("internship")) {
      selectedJobTypes = ["Internship"];
    } else if (oppArr.includes("job")) {
      selectedJobTypes = ["Full-Time Job"];
    }

    const workModeLabelMap = {
      remote: "Remote",
      onsite: "On-site",
      hybrid: "Hybrid",
    };
    const formattedWorkMode = workModeArr.map((m) => workModeLabelMap[m] || m).join(", ");

    const preferencesData = {
      preferredJobTypes: selectedJobTypes,
      workMode: formattedWorkMode,
      availabilityToJoin: availabilityMap[availability] || availability,
      willingToRelocate: relocate,
      preferredLocations: cities,
      preferredDomains: domains,
      preferredRoles: domains,
      skills: skills,
    };

    await handleSubmit(
      () => updateCandidatePreferences(preferencesData),
      {
        message: "Career preferences updated successfully!",
        callback: (data) => {
          const updatedPercentage = data?.profileCompletionPercentage || percentage;
          setPercentage(updatedPercentage);
          navigate("/resume-upload");
        },
      }
    );
  };
  // =========================================================
  // UI
  // =========================================================
  return (
    <main className="min-h-screen bg-[#F4F7FB]">
      {/* HEADER */}
      <Header />
      <div className="mx-auto w-full max-w-[1120px] px-3 py-4 sm:px-6 sm:py-6">
        {/* STEPPER */}

        <Stepper currentStep={3} />

        {/* CARD */}

        <section className="rounded-2xl border border-[#D5DAE3] bg-white px-4 py-5 shadow-sm sm:px-7 sm:py-6">
          {/* =================================================
              HEADING
          ================================================= */}

          <div className="flex items-start gap-2 sm:items-center sm:gap-3">
            <BriefcaseBusiness
              size={21}
              className="mt-0.5 shrink-0 text-[#20242A]"
            />

            <div>
              <h1 className="text-base font-semibold text-[#20242A] sm:text-lg">
                Hiring & Placement Preferences
              </h1>

              <p className="mt-1 text-xs text-[#98A2B3] sm:text-sm">
                Specify your desired job roles, location choices, and joining
                readiness
              </p>
            </div>
          </div>

          {/* =================================================
              TOP ROW
          ================================================= */}

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {/* OPPORTUNITY */}

            <div className="min-w-0 relative" ref={dropdownRef}>
              <label className="mb-2 block text-sm font-medium">
                Choose an opportunity
                <span className="text-red-500"> *</span>
              </label>

              <button
                type="button"
                onClick={() => setIsOpportunityOpen((prev) => !prev)}
                className={`w-full rounded-lg border px-3 py-3 text-sm text-left outline-none bg-white flex items-center justify-between focus:border-[#0055FF] sm:px-4 cursor-pointer ${
                  errors.opportunity ? "border-red-500" : "border-[#D5DAE3]"
                }`}
              >
                <span className={getOpportunityDisplayText() === "Select an option" ? "text-gray-400" : "text-[#20242A] font-medium"}>
                  {getOpportunityDisplayText()}
                </span>
                <ChevronDown size={18} className="text-gray-500 shrink-0 ml-2" />
              </button>

              {isOpportunityOpen && (
                <div className="absolute z-30 mt-1 w-full rounded-lg border border-[#D5DAE3] bg-white p-2 shadow-lg flex flex-col gap-1">
                  <div
                    onClick={() => toggleOpportunity("internship")}
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-[#F0F5FF] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={(Array.isArray(opportunity) ? opportunity : normalizeOpportunity(opportunity)).includes("internship")}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#0055FF] accent-[#0055FF] cursor-pointer"
                    />
                    <span className="font-medium text-[#20242A]">Internship</span>
                  </div>

                  <div
                    onClick={() => toggleOpportunity("job")}
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-[#F0F5FF] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={(Array.isArray(opportunity) ? opportunity : normalizeOpportunity(opportunity)).includes("job")}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#0055FF] accent-[#0055FF] cursor-pointer"
                    />
                    <span className="font-medium text-[#20242A]">Full-Time Job</span>
                  </div>

                  <div
                    onClick={() => toggleOpportunity("both")}
                    className="flex items-center gap-3 rounded-md border-t border-gray-100 px-3 py-2.5 mt-1 text-sm hover:bg-[#F0F5FF] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={
                        (Array.isArray(opportunity) ? opportunity : normalizeOpportunity(opportunity)).includes("internship") &&
                        (Array.isArray(opportunity) ? opportunity : normalizeOpportunity(opportunity)).includes("job")
                      }
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#0055FF] accent-[#0055FF] cursor-pointer"
                    />
                    <span className="font-medium text-[#20242A]">Both (Internship & Full-Time Job)</span>
                  </div>
                </div>
              )}

              {errors.opportunity && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.opportunity}
                </p>
              )}
            </div>

            {/* WORK MODE */}

            <div className="min-w-0 relative" ref={workModeDropdownRef}>
              <label className="mb-2 block text-sm font-medium">
                Preferred Work Mode
                <span className="text-red-500"> *</span>
              </label>

              <button
                type="button"
                onClick={() => setIsWorkModeOpen((prev) => !prev)}
                className={`w-full rounded-lg border px-3 py-3 text-sm text-left outline-none bg-white flex items-center justify-between focus:border-[#0055FF] sm:px-4 cursor-pointer ${
                  errors.workMode ? "border-red-500" : "border-[#D5DAE3]"
                }`}
              >
                <span className={getWorkModeDisplayText() === "Select an option" ? "text-gray-400" : "text-[#20242A] font-medium"}>
                  {getWorkModeDisplayText()}
                </span>
                <ChevronDown size={18} className="text-gray-500 shrink-0 ml-2" />
              </button>

              {isWorkModeOpen && (
                <div className="absolute z-30 mt-1 w-full rounded-lg border border-[#D5DAE3] bg-white p-2 shadow-lg flex flex-col gap-1">
                  <div
                    onClick={() => toggleWorkMode("remote")}
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-[#F0F5FF] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={(Array.isArray(workMode) ? workMode : normalizeWorkMode(workMode)).includes("remote")}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#0055FF] accent-[#0055FF] cursor-pointer"
                    />
                    <span className="font-medium text-[#20242A]">Remote</span>
                  </div>

                  <div
                    onClick={() => toggleWorkMode("onsite")}
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-[#F0F5FF] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={(Array.isArray(workMode) ? workMode : normalizeWorkMode(workMode)).includes("onsite")}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#0055FF] accent-[#0055FF] cursor-pointer"
                    />
                    <span className="font-medium text-[#20242A]">On-site</span>
                  </div>

                  <div
                    onClick={() => toggleWorkMode("hybrid")}
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm hover:bg-[#F0F5FF] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={(Array.isArray(workMode) ? workMode : normalizeWorkMode(workMode)).includes("hybrid")}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#0055FF] accent-[#0055FF] cursor-pointer"
                    />
                    <span className="font-medium text-[#20242A]">Hybrid</span>
                  </div>
                </div>
              )}

              {errors.workMode && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.workMode}
                </p>
              )}
            </div>
          </div>

          {/* =================================================
              LOCATIONS
          ================================================= */}

          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium">
              Preferred Cities / Location
              <span className="text-red-500"> *</span>
              <span className="mt-1 block font-normal text-gray-500 sm:ml-2 sm:mt-0 sm:inline">
                (Allow a maximum of 5 location selections)
              </span>
            </label>

            {/* RESPONSIVE ADD CITY */}

            <div className="flex w-full max-w-[650px] flex-col gap-2 sm:flex-row sm:gap-3">
              <input
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCity();
                  }
                }}
                placeholder="Add city"
                className={`min-w-0 flex-1 rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0055FF] sm:px-4 ${
                  errors.cities ? "border-red-500" : "border-[#D5DAE3]"
                }`}
              />

              <button
                type="button"
                onClick={addCity}
                disabled={cities.length >= 5}
                className="w-full rounded-lg border border-gray-400 px-6 py-3 text-sm font-semibold transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:py-0"
              >
                ADD
              </button>
            </div>

            {errors.cities && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.cities}
              </p>
            )}

            {/* CITY CHIPS */}

            <div className="mt-3 flex flex-wrap gap-2">
              {cities.map((city) => (
                <Chip
                  key={city}
                  text={city}
                  onRemove={() => removeCity(city)}
                />
              ))}
            </div>
          </div>

          {/* =================================================
              RELOCATE + AVAILABILITY
          ================================================= */}

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {/* RELOCATE */}

            <label className="flex w-full cursor-pointer items-center gap-3 rounded-lg bg-[#F7F7F8] px-4 py-3 text-sm sm:w-fit sm:px-5">
              <input
                type="checkbox"
                checked={relocate}
                onChange={(e) => setRelocate(e.target.checked)}
                className="h-4 w-4 shrink-0 accent-[#0055FF]"
              />
              Ready to Relocate
            </label>

            {/* AVAILABILITY */}
            <div className="min-w-0">
              <Select
                label="Availability to Join"
                required={true}
                value={availability}
                onChange={(val) => {
                  setAvailability(val);
                  clearError("availability");
                }}
                options={[
                  { label: "Immediately", value: "immediate" },
                  { label: "Within a Month", value: "1-month" },
                  { label: "2-3 Months", value: "2-months" },
                ]}
                placeholder="Select Month"
                error={errors.availability}
              />
            </div>
          </div>

          {/* =================================================
              DOMAINS
          ================================================= */}

          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium">
              Preferred Domains
              <span className="text-red-500"> *</span>
              <span className="mt-1 block font-normal text-gray-500 sm:ml-2 sm:mt-0 sm:inline">
                (Select All That Apply)
              </span>
            </label>

            <AddField
              value={domainInput}
              onChange={setDomainInput}
              onAdd={addDomain}
              placeholder="Add custom domain i.e., Web3, Game Dev"
              hasError={!!errors.domains}
            />

            {errors.domains && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.domains}
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {domains.map((domain) => (
                <Chip
                  key={domain}
                  text={domain}
                  onRemove={() => removeDomain(domain)}
                />
              ))}
            </div>
          </div>

          {/* =================================================
              SKILLS
          ================================================= */}

          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium">
              Preferred Technical Skills & Soft Skills
              <span className="text-red-500"> *</span>
            </label>

            <AddField
              value={skillInput}
              onChange={setSkillInput}
              onAdd={addSkill}
              placeholder="Add Skills"
              hasError={!!errors.skills}
            />

            {errors.skills && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.skills}
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Chip
                  key={skill}
                  text={skill}
                  onRemove={() => removeSkill(skill)}
                />
              ))}
            </div>
          </div>

          {/* =================================================
              SAVE + BACK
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

// =========================================================
// CHIP
// =========================================================

const Chip = ({ text, onRemove }) => {
  return (
    <div className="flex max-w-full items-center gap-2 rounded-full border border-[#D5DAE3] bg-[#F4F7FA] px-3 py-1.5 text-xs text-[#475467] sm:px-4">
      <span className="max-w-[calc(100vw-100px)] truncate sm:max-w-none">
        {text}
      </span>

      <button
        type="button"
        onClick={onRemove}
        className="shrink-0 cursor-pointer"
      >
        <X size={13} />
      </button>
    </div>
  );
};

// =========================================================
// REUSABLE ADD INPUT
// =========================================================

const AddField = ({ value, onChange, onAdd, placeholder, hasError }) => {
  return (
    <div className="flex w-full max-w-[650px] flex-col gap-2 sm:flex-row sm:gap-3">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onAdd();
          }
        }}
        placeholder={placeholder}
        className={`min-w-0 flex-1 rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0055FF] sm:px-4 ${
          hasError ? "border-red-500" : "border-[#D5DAE3]"
        }`}
      />

      <button
        type="button"
        onClick={onAdd}
        className="w-full rounded-lg border border-gray-400 px-6 py-3 text-sm font-semibold transition hover:bg-gray-50 sm:w-auto sm:py-0"
      >
        ADD
      </button>
    </div>
  );
};

export default CareerPreferences;
