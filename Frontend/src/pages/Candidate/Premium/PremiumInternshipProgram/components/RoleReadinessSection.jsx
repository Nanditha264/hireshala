import React from "react";
import { StepCard, Dropdown, TextField } from "./FormUI";
import linkIcon from "../../../../../assets/icons/link.svg";

export function RoleReadinessSection({
  values, errors, handleChange, handleBlur,
  skills, setSkills, skillErrors, setSkillErrors,
  currentSkills, SKILL_LEVEL_OPTIONS
}) {
  return (
    <StepCard stepNumber={3} title="Role Readiness Assessment" description="Help us understand your skills, experience and motivation to find the best match for you."
    >
      <fieldset className="border-0 p-0 m-0 flex flex-col gap-3">
        <legend className="font-inter font-medium text-[14px] leading-5 text-[#64748B]">Skill Proficiency (Role-Based)</legend>
        <div className="grid grid-cols-2 sm:grid-cols-5 mt-3 gap-x-4 gap-y-5 sm:gap-y-4">
          {currentSkills.names.map((skill, i) => (
            <Dropdown key={skill} label={skill} placeholder="Level" options={SKILL_LEVEL_OPTIONS} isCompact
              className="w-full min-w-0"
              value={skills[skill] || ""} onChange={(v) => { setSkills((s) => ({ ...s, [skill]: v })); setSkillErrors((e) => ({ ...e, [skill]: "" })); }} error={skillErrors[skill]} />
          ))}
        </div>
      </fieldset>
      <TextField label="Project Experience" required placeholder="Built a full-stack e-commerce website using MERN stack." value={values.projectExp} onChange={handleChange("projectExp")} onBlur={handleBlur("projectExp")} error={errors.projectExp} />
      <TextField label="Previous Internship Experience" required placeholder="Frontend Developer Intern at WebSolutions (Jan 2024 - Mar 2024)" value={values.prevIntern} onChange={handleChange("prevIntern")} onBlur={handleBlur("prevIntern")} error={errors.prevIntern} />
      <TextField label="Portfolio (Optional)" type="link" placeholder="https://arjunsharmaa.xyz" icon={linkIcon} value={values.portfolio} onChange={handleChange("portfolio")} onBlur={handleBlur("portfolio")} error={errors.portfolio} />
      <TextField label="GitHub (Optional)" type="link" placeholder="https://github.com/arjunsharma" icon={linkIcon} value={values.github} onChange={handleChange("github")} onBlur={handleBlur("github")} error={errors.github} />
      <TextField label="LinkedIn (Optional)" type="link" placeholder="https://linkedin.in/arjunsharma" icon={linkIcon} value={values.linkedin} onChange={handleChange("linkedin")} onBlur={handleBlur("linkedin")} error={errors.linkedin} />
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="motivation" className="font-inter font-medium text-[14px] leading-5 text-[#0F172A]">Motivation Statement <span className="text-[#DC2626]">*</span></label>
          <span className="font-inter font-normal text-[14px] leading-6 text-[#434653] opacity-60">{values.motivation.length}/150</span>
        </div>
        <textarea
  id="motivation"
  rows={3}
  maxLength={150}
  placeholder="I am eager to learn, contribute to real-world projects, and grow as a developer by working with experienced professionals."
  value={values.motivation}
  onChange={handleChange("motivation")}
  onBlur={handleBlur("motivation")}
  className={`w-full px-3 py-2.5 rounded-lg border ${
    errors.motivation
      ? "border-[#DC2626]"
      : "border-[#E2E8F0]"
  } bg-white resize-none text-[14px] font-inter text-[#6B7280] leading-5 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30`}
/></div>
    </StepCard>
  );
}
