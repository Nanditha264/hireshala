import { useEffect, useState } from "react";
import { BriefcaseBusiness, X } from "lucide-react";

import Stepper from "../Components/Stepper";
import Header from "../Components/Header";
import SaveAndContinue from "../Components/SaveAndContinue";
import { useNavigate } from "react-router-dom";
import { updateCandidatePreferences } from "../../../../services/candidate/candidateServices";
import { useProfilePercentage } from "../hooks/useProfilePercentage";
import { useFormAutoSave } from "../hooks/useFormAutoSave";
import { useSubmitHandler } from "../hooks/useSubmitHandler";
import { formDataStorage } from "../../../../utils/helper/storageHelper";

const CareerPreferences = () => {
  const navigate = useNavigate();
  const { percentage, setPercentage } = useProfilePercentage();
  const { isLoading, handleSubmit } = useSubmitHandler();

  const [opportunity, setOpportunity] = useState("");
  const [workMode, setWorkMode] = useState("");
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

  useEffect(() => {
    const savedData = formDataStorage.get("careerPreferences");
    if (!savedData) return;

    try {
      const data = savedData;

      setOpportunity(data.opportunity || "");
      setWorkMode(data.workMode || "");
      setAvailability(data.availability || "");
      setRelocate(data.relocate || false);

      setCities(Array.isArray(data.cities) ? data.cities : []);
      setDomains(Array.isArray(data.domains) ? data.domains : []);
      setSkills(Array.isArray(data.skills) ? data.skills : []);
    } catch (error) {
      console.error("Failed to load career preferences:", error);
    }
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
    const newErrors = {
      opportunity: opportunity ? "" : "Please choose an opportunity.",
      workMode: workMode ? "" : "Please select a preferred work mode.",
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
    // Map frontend values to backend enum values
    const workModeMap = {
      remote: "Remote",
      onsite: "On-site",
      hybrid: "Hybrid",
    };

    const availabilityMap = {
      immediate: "Immediate",
      "1-month": "Within a Month",
      "2-months": "2-3 Months",
      "3-months": "2-3 Months",
    };

    const preferencesData = {
      preferredJobTypes: [
        opportunity === "both"
          ? "Both"
          : opportunity === "internship"
            ? "Internship"
            : "Full-Time Job",
      ],
      workMode: workModeMap[workMode] || workMode,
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

            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium">
                Choose an opportunity
                <span className="text-red-500"> *</span>
              </label>

              <select
                value={opportunity}
                onChange={(e) => {
                  setOpportunity(e.target.value);
                  clearError("opportunity");
                }}
                className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0055FF] sm:px-4 ${
                  errors.opportunity ? "border-red-500" : "border-[#D5DAE3]"
                }`}
              >
                <option value="">Select an option</option>

                <option value="internship">Internship</option>

                <option value="job">Full-Time Job</option>

                <option value="both">Both</option>
              </select>

              {errors.opportunity && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.opportunity}
                </p>
              )}
            </div>

            {/* WORK MODE */}

            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium">
                Preferred Work Mode
                <span className="text-red-500"> *</span>
              </label>

              <select
                value={workMode}
                onChange={(e) => {
                  setWorkMode(e.target.value);
                  clearError("workMode");
                }}
                className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0055FF] sm:px-4 ${
                  errors.workMode ? "border-red-500" : "border-[#D5DAE3]"
                }`}
              >
                <option value="">Select an option</option>

                <option value="remote">Remote</option>

                <option value="onsite">On-site</option>

                <option value="hybrid">Hybrid</option>
              </select>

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
              <label className="mb-2 block text-sm font-medium">
                Availability to Join
                <span className="text-red-500"> *</span>
              </label>

              <select
                value={availability}
                onChange={(e) => {
                  setAvailability(e.target.value);
                  clearError("availability");
                }}
                className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0055FF] sm:px-4 ${
                  errors.availability ? "border-red-500" : "border-[#D5DAE3]"
                }`}
              >
                <option value="">Select Month</option>

                <option value="immediate">Immediately</option>

                <option value="1-month">Within a Month</option>

                <option value="2-months">2-3 Months</option>
              </select>

              {errors.availability && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.availability}
                </p>
              )}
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
