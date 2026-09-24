import React from "react";
import { StepCard, SelectField, Dropdown } from "./FormUI";

export function InternshipProgramSection({
  domain, setDomain, setDomainError, domainError, OPTIONS, getDomainSkills, setSkills, setSkillErrors,
  joining, setJoining, setJoiningError, joiningError,
  workMode, setWorkMode, setWorkModeError, workModeError
}) {
  return (
    <StepCard stepNumber={2} title="Internship Program Selection" description="Select your preferred program and specify your preferences." panelSize="program"
    >
      <SelectField label="Internship Program" placeholder="Premium Internship Program" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
          <Dropdown label="Preferred Domain" placeholder="Full Stack Development" headerLabel="Select language" options={OPTIONS.domain} required
          value={domain} onChange={(v) => {
            setDomain(v);
            setDomainError("");
            const nextNames = getDomainSkills(v).names;
            setSkills(Object.fromEntries(nextNames.map((s) => [s, ""])));
            setSkillErrors({});
          }} error={domainError} />
        <SelectField label="Preferred Batch" placeholder="July 2025" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
        <Dropdown label="Joining Availability" placeholder="Immediately" options={OPTIONS.joining} required
          value={joining} onChange={(v) => { setJoining(v); setJoiningError(""); }} error={joiningError} />
        <Dropdown label="Preferred Work Mode" placeholder="Hybrid" options={OPTIONS.workMode} required
          value={workMode} onChange={(v) => { setWorkMode(v); setWorkModeError(""); }} error={workModeError} />
      </div>
    </StepCard>
  );
}
