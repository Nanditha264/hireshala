import { useEffect, useState } from "react";
import { BriefcaseBusiness } from "lucide-react";
import { useNavigate } from "react-router-dom";
import InternshipForm from "../InternshipForm";
import FullTimeForm from "../FullTimeForm";
import Stepper from "../Components/Stepper";
import Header from "../Components/Header";
import SaveAndContinue from "../Components/SaveAndContinue";
import { useProfilePercentage } from "../hooks/useProfilePercentage";
import { useFormAutoSave } from "../hooks/useFormAutoSave";
import { useSubmitHandler } from "../hooks/useSubmitHandler";
import { updateCandidateExperience } from "../../../../services/candidate/candidateServices";
import { formDataStorage } from "../../../../utils/helper/storageHelper";

const ExperienceChoice = ({
  question,
  radioName,
  hasChoice,
  onChange,
  error,
  children,
}) => (
  <div className={radioName === "fulltime" ? "mt-8" : ""}>
    <p className="mb-2 text-sm font-medium text-[#343A46]">{question}</p>

    <div className="flex items-center gap-8">
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="radio"
          name={radioName}
          checked={hasChoice === true}
          onChange={() => onChange(true)}
          className="h-4 w-4 accent-[#155EEF]"
        />
        Yes
      </label>

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="radio"
          name={radioName}
          checked={hasChoice === false}
          onChange={() => onChange(false)}
          className="h-4 w-4 accent-[#155EEF]"
        />
        No
      </label>
    </div>

    {error && (
      <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
    )}

    {hasChoice === true && <div className="mt-5">{children}</div>}
  </div>
);

const WorkExperience = () => {
  const navigate = useNavigate();
  const { percentage, setPercentage } = useProfilePercentage();
  const { isLoading, handleSubmit } = useSubmitHandler();

  // =========================================================
  const [hasInternship, setHasInternship] = useState(null);
  const [internshipError, setInternshipError] = useState("");
  const [internships, setInternships] = useState([]);

  // =========================================================
  // FULL TIME EXPERIENCE
  // =========================================================
  const [hasWorkExperience, setHasWorkExperience] = useState(null);
  const [workExperienceError, setWorkExperienceError] = useState("");
  const [experiences, setExperiences] = useState([]);

  // =========================================================
  // LOAD SAVED DATA
  // =========================================================
  useEffect(() => {
    const savedData = formDataStorage.get("workExperience");
    if (!savedData) return;
    try {
      const data = savedData;
      setHasInternship(
        data.hasInternship !== undefined ? data.hasInternship : null,
      );
      setHasWorkExperience(
        data.hasWorkExperience !== undefined ? data.hasWorkExperience : null,
      );
      if (data.internships?.length) {
        setInternships(data.internships);
      }
      if (data.experiences?.length) {
        setExperiences(data.experiences);
      }
    } catch (error) {
      console.error("Failed to load work experience:", error);
    }
  }, []);

  // =========================================================
  // AUTO-SAVE TO LOCALSTORAGE
  // =========================================================
  useFormAutoSave("workExperience", {
    hasInternship,
    hasWorkExperience,
    internships,
    experiences,
  });

  // =========================================================
  // INTERNSHIP YES / NO
  // =========================================================
  const handleInternshipChange = (value) => {
    setHasInternship(value);
    setInternshipError("");

    if (!value) {
      setInternships([]);
    }
  };

  // =========================================================
  // FULL TIME YES / NO
  // =========================================================
  const handleWorkExperienceChange = (value) => {
    setHasWorkExperience(value);
    setWorkExperienceError("");

    if (!value) {
      setExperiences([]);
    }
  };

  // =========================================================
  // VALIDATE
  // =========================================================
  const validateForm = () => {
    let valid = true;

    if (hasInternship === null) {
      setInternshipError("Please select Yes or No.");
      valid = false;
    } else if (hasInternship === true && internships.length === 0) {
      setInternshipError("Please add at least one internship experience.");
      valid = false;
    } else {
      setInternshipError("");
    }

    if (hasWorkExperience === null) {
      setWorkExperienceError("Please select Yes or No.");
      valid = false;
    } else if (hasWorkExperience === true && experiences.length === 0) {
      setWorkExperienceError(
        "Please add at least one full-time work experience.",
      );
      valid = false;
    } else {
      setWorkExperienceError("");
    }

    return valid;
  };

  // =========================================================
  // SAVE + CONTINUE
  // =========================================================
  const onSubmit = async () => {
    const isValid = validateForm();
    if (!isValid) return;

    const parseDate = (dateString) => {
      if (
        !dateString ||
        (typeof dateString === "string" && dateString.trim() === "")
      )
        return null;
      try {
        const date = new Date(dateString);
        if (!isNaN(date.getTime())) {
          return date.toISOString().split("T")[0];
        }
        const fallbackDate = new Date(`${dateString} 1`);
        if (!isNaN(fallbackDate.getTime())) {
          return fallbackDate.toISOString().split("T")[0];
        }
        return null;
      } catch (error) {
        console.warn(`Error parsing date: ${dateString}`, error);
        return null;
      }
    };

    const transformExperience = (exp) => {
      const comp = exp.companyName || exp.company || "";
      const title = exp.jobTitle || exp.role || "";
      const start = exp.startDate || exp.joiningDate || null;
      const end = exp.endDate || exp.lastWorkingDate || null;

      return {
        companyName: typeof comp === "string" ? comp.trim() : "",
        jobTitle: typeof title === "string" ? title.trim() : "",
        startDate: parseDate(start),
        ...(exp.currentlyWorking ? {} : { endDate: parseDate(end) }),
        currentlyWorking: exp.currentlyWorking === true,
      };
    };

    const experienceData = {
      hasInternshipExperience: hasInternship === true,
      internshipExperiences:
        hasInternship === true ? internships.map(transformExperience) : [],
      hasFullTimeExperience: hasWorkExperience === true,
      fullTimeExperiences:
        hasWorkExperience === true ? experiences.map(transformExperience) : [],
    };

    console.log(
      "📤 Submitting experience data:",
      JSON.stringify(experienceData, null, 2),
    );

    await handleSubmit(() => updateCandidateExperience(experienceData), {
      message: "Work experience updated successfully!",
      callback: (data) => {
        const updatedPercentage =
          data?.profileCompletionPercentage || percentage;
        setPercentage(updatedPercentage);
        navigate("/career-preferences");
      },
    });
  };

  // =========================================================
  // UI
  // =========================================================
  return (
    <main className="min-h-screen bg-[#F3F6FA]">
      {/* HEADER / NAVBAR */}
      <Header />
      {/* STEPPER */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-6">
        <Stepper currentStep={2} />
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          {/* PAGE TITLE */}
          <div className="mb-7 flex items-center gap-2">
            <BriefcaseBusiness
              size={21}
              strokeWidth={1.8}
              className="text-[#1F2937]"
            />
            <h1 className="text-lg font-semibold text-[#20242A]">
              Work Experience / Internships
            </h1>
          </div>

          {/* INTERNSHIP */}
          <ExperienceChoice
            question="Do you have Internship Experience?"
            radioName="internship"
            hasChoice={hasInternship}
            onChange={handleInternshipChange}
            error={internshipError}
          >
            <InternshipForm
              internships={internships}
              setInternships={setInternships}
            />
          </ExperienceChoice>

          {/* FULL TIME */}
          <ExperienceChoice
            question="Do you have Full-Time Work Experience?"
            radioName="fulltime"
            hasChoice={hasWorkExperience}
            onChange={handleWorkExperienceChange}
            error={workExperienceError}
          >
            <FullTimeForm
              experiences={experiences}
              setExperiences={setExperiences}
            />
          </ExperienceChoice>

          {/* SAVE & CONTINUE */}
          <SaveAndContinue
            onClick={onSubmit}
            onBack={() => navigate("/academic-credentials")}
            isLoading={isLoading}
          />
        </section>
      </div>
    </main>
  );
};

export default WorkExperience;
