import { Briefcase } from "lucide-react";
import CandidateProfileSection from "./CandidateProfileSection";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  } catch (e) {
    return dateStr;
  }
};

const ProfessionalSummary = ({ profileData }) => {
  const expObj = profileData?.experience || {};

  const internships = (expObj.internshipExperiences || expObj.internships || []).map((item) => ({
    ...item,
    typeLabel: "Internship",
  }));

  const fullTimes = (expObj.fullTimeExperiences || expObj.experiences || []).map((item) => ({
    ...item,
    typeLabel: "Full Time",
  }));

  const allExperiences = [...internships, ...fullTimes];

  const hasExperience =
    expObj.hasInternshipExperience ||
    expObj.hasFullTimeExperience ||
    expObj.hasExperience ||
    allExperiences.length > 0;

  return (
    <CandidateProfileSection
      title="Professional Summary"
      icon={Briefcase}
      editPath="/work-experience"
    >
      {/* Body */}
      <div className="px-3 sm:px-6 py-3.5 sm:py-4">
        {allExperiences.length > 0 ? (
          allExperiences.map((job, index) => {
            const isLast = index === allExperiences.length - 1;
            const roleName = job.jobTitle || job.role || job.designation || "Role";
            const compName = job.companyName || job.company || "Company";

            let dateText = "";
            if (job.currentlyWorking) {
              dateText = job.startDate ? `${formatDate(job.startDate)} - Present` : "Present";
            } else if (job.startDate && job.endDate) {
              dateText = `${formatDate(job.startDate)} - ${formatDate(job.endDate)}`;
            } else if (job.startDate) {
              dateText = formatDate(job.startDate);
            } else if (job.duration) {
              dateText = job.duration;
            }

            const typeText = job.typeLabel || job.type || "";

            return (
              <div
                key={job._id || `${compName}-${roleName}-${index}`}
                className={`relative flex gap-3 sm:gap-4 ${
                  !isLast ? "mb-4 sm:mb-5" : ""
                }`}
              >
                {/* Timeline */}
                <div className="relative w-6 flex-shrink-0">
                  {/* Top Dot */}
                  <div className="absolute left-1/2 top-1 -translate-x-1/2 z-10 h-2.5 w-2.5 rounded-full bg-[#10B981]" />

                  {/* Line */}
                  <div
                    className={`absolute left-1/2 top-3 -translate-x-1/2 w-[2px] bg-[#10B981] ${
                      index === 0 ? "h-[34px]" : "h-[24px]"
                    }`}
                  />

                  {/* Bottom Dot for last item */}
                  {isLast && (
                    <div className="absolute left-1/2 top-[34px] -translate-x-1/2 z-10 h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-bold text-[#1E293B]">
                    {roleName}
                  </h3>

                  <p className="mt-0.5 text-[13px] sm:text-[14px] text-[#64748B] break-words leading-relaxed">
                    {compName}
                    {typeText ? ` • ${typeText}` : ""}
                    {dateText ? ` • ${dateText}` : ""}
                    {job.status ? ` • ${job.status}` : ""}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-3 sm:p-4 rounded-xl border border-slate-200 bg-[#F8FAFC]">
            <p className="text-[13px] font-semibold text-[#334155]">
              {hasExperience ? "No experience entries added" : "Fresher (No Prior Experience)"}
            </p>
            <p className="text-[11px] sm:text-[12px] text-[#64748B] mt-0.5">
              Add your internships or job experience to stand out to employers.
            </p>
          </div>
        )}
      </div>
    </CandidateProfileSection>
  );
};

export default ProfessionalSummary;