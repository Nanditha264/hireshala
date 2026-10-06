
import { CheckCircle2, Mail, Briefcase, Users, Folder, Calendar } from "lucide-react";
import bluePeoplePlus from "../../../../../assets/images/blue-people-plus.svg";

/**
 * MetaCardIcon Component
 * Extracted to avoid SonarQube code duplication
 */
const MetaCardIcon = ({ card = {} }) => {
  const LucideIcon = card?.LucideIcon;
  return (
    <div className={`w-[38px] h-[38px] rounded-[8px] ${card?.bgClass || "bg-gray-100"} flex items-center justify-center shrink-0`}>
      {card?.customIcon ? (
        <img src={card.customIcon} alt="" className="w-[24px] h-[14px] object-contain" />
      ) : LucideIcon ? (
        <LucideIcon className={`w-5 h-5 ${card?.iconColor || ""}`} />
      ) : null}
    </div>
  );
};

const renderFormattedText = (content) => {
  if (!content) return null;
  if (typeof content === "string" && (content.includes("<") || content.includes(">"))) {
    return (
      <div
        className="max-w-[539px] font-inter font-normal text-[14px] leading-[25px] text-[#64748B] [&_p]:mb-2 [&_strong]:font-bold [&_b]:font-bold [&_em]:italic [&_i]:italic [&_u]:underline [&_[style*='text-align:_center']]:text-center [&_[style*='text-align:center']]:text-center [&_[style*='text-align:_right']]:text-right [&_[style*='text-align:right']]:text-right [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }
  return (
    <p className="max-w-[539px] font-inter font-normal text-[14px] leading-[25px] text-[#64748B] whitespace-pre-line">
      {content}
    </p>
  );
};

const renderListItem = (item) => {
  if (!item) return null;
  if (typeof item === "string" && (item.includes("<") || item.includes(">"))) {
    return (
      <div
        className="font-inter font-normal text-[14px] leading-[25px] text-[#64748B] [&_strong]:font-bold [&_b]:font-bold [&_em]:italic [&_i]:italic [&_u]:underline [&_[style*='text-align:_center']]:text-center [&_[style*='text-align:center']]:text-center [&_[style*='text-align:_right']]:text-right [&_[style*='text-align:right']]:text-right"
        dangerouslySetInnerHTML={{ __html: item }}
      />
    );
  }
  return <span>{item}</span>;
};

/**
 * JobSummary Component
 */
const JobSummary = ({
  aboutRole = "",
  requiredSkills = [],
  datePosted = "",
  applicationEndDate = "",
  estimatedPay = "",
  employmentType = "",
  keyResponsibilities = [],
  requirements = [],
  preferredQualifications = [],
  eligibility = [],
  additionalInfo = "",
  employeeBenefits = [],
  additionalEmployeeBenefits = "",
  additionalCompensation = "",
  hiringHighlights = [],
  experience = "",
  duration = "",
  numberOfOpenings = null,
  category = "",
  department = "",
  title = "Job Post Summary",
  previewTitle = "PREVIEW JOB PAGE",
}) => {
  const metaCards = [
    {
      id: "date-posted",
      label: "Date Posted",
      value: datePosted || "N/A",
      customIcon: bluePeoplePlus,
      bgClass: "bg-[#E8F1FF]",
    },
    {
      id: "estimated-pay",
      label: "Estimated Pay",
      value: estimatedPay || "Not Disclosed",
      LucideIcon: CheckCircle2,
      iconColor: "text-[#059669]",
      bgClass: "bg-[#E6F4EA]",
    },
    {
      id: "employment-type",
      label: "Employment Type",
      value: employmentType || "Full Time",
      LucideIcon: Mail,
      iconColor: "text-[#D97706]",
      bgClass: "bg-[#FFF4E5]",
    },
  ];

  if (applicationEndDate) {
    metaCards.push({
      id: "application-end-date",
      label: "Application Deadline",
      value: applicationEndDate,
      LucideIcon: Calendar,
      iconColor: "text-[#3B82F6]",
      bgClass: "bg-[#EFF6FF]",
    });
  }

  return (
    <section className="w-full bg-white rounded-xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-6">

      {/* Top Highlights & Meta Chips */}
      {(hiringHighlights.length > 0 || experience || duration || numberOfOpenings || category || department) && (
        <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-200/80">
          {hiringHighlights.map((hl) => (
            <span
              key={hl}
              className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 font-medium text-xs border border-blue-200/80"
            >
              ✦ {hl}
            </span>
          ))}

          {experience && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200/80">
              <Briefcase className="w-3.5 h-3.5 text-slate-500" />
              Exp: {experience}
            </span>
          )}

          {duration && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200/80">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              Duration: {duration}
            </span>
          )}

          {numberOfOpenings !== null && numberOfOpenings !== undefined && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200/80">
              <Users className="w-3.5 h-3.5 text-slate-500" />
              {numberOfOpenings} {numberOfOpenings === 1 ? "Opening" : "Openings"}
            </span>
          )}

          {(category || department) && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200/80">
              <Folder className="w-3.5 h-3.5 text-slate-500" />
              {[category, department].filter(Boolean).join(" • ")}
            </span>
          )}
        </div>
      )}

      {/* ── Two-column grid: Left (Title + About + Skills + Requirements + Eligibility + Additional Info) | Right (Responsibilities + Preferred + Perks) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section Title */}
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 mb-5">
            {title}
          </h2>

          {/* ABOUT THE ROLE */}
          {aboutRole && (
            <div>
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide mb-2.5 whitespace-nowrap">
                ABOUT THE ROLE
              </h3>
              {renderFormattedText(aboutRole)}
            </div>
          )}

          {/* REQUIRED SKILLS */}
          {requiredSkills.length > 0 && (
            <div>
              <div className="w-full border-t border-slate-200/70 mb-5" aria-hidden="true" />
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide mb-2.5 whitespace-nowrap">
                REQUIRED SKILLS
              </h3>
              <div className="flex flex-wrap gap-2">
                {requiredSkills.map((skill) => (
                  <div
                    key={skill}
                    className="px-3 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center justify-center"
                  >
                    <span className="font-medium text-xs whitespace-nowrap">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REQUIREMENTS */}
          {requirements.length > 0 && (
            <div>
              <div className="w-full border-t border-slate-200/70 mb-5" aria-hidden="true" />
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide mb-2.5 whitespace-nowrap">
                REQUIREMENTS
              </h3>
              <ul className="space-y-2.5 font-normal text-sm leading-6 text-slate-600">
                {requirements.map((req, idx) => (
                  <li key={req || idx} className="flex items-start gap-2.5">
                    <span className="text-slate-400 select-none">•</span>
                    {renderListItem(req)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ELIGIBILITY */}
          {eligibility.length > 0 && (
            <div>
              <div className="w-full border-t border-slate-200/70 mb-5" aria-hidden="true" />
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide mb-2.5 whitespace-nowrap">
                ELIGIBILITY
              </h3>
              <ul className="space-y-2.5 font-normal text-sm leading-6 text-slate-600">
                {eligibility.map((item, idx) => (
                  <li key={item || idx} className="flex items-start gap-2.5">
                    <span className="text-slate-400 select-none">•</span>
                    {renderListItem(item)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ADDITIONAL INFORMATION */}
          {additionalInfo && (
            <div>
              <div className="w-full border-t border-slate-200/70 mb-5" aria-hidden="true" />
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide mb-2.5 whitespace-nowrap">
                ADDITIONAL INFORMATION
              </h3>
              {renderFormattedText(additionalInfo)}
            </div>
          )}

          {/* DESKTOP-ONLY PREVIEW JOB PAGE */}
          <div className="hidden lg:block pt-4">
            <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide mb-4 whitespace-nowrap">
              {previewTitle}
            </h3>
            <div className="flex flex-wrap items-center gap-6">
              {metaCards.map((card) => (
                <div key={card.id} className="flex items-center gap-3 min-w-[160px]">
                  <MetaCardIcon card={card} />
                  <div className="flex flex-col">
                    <span className="font-medium text-xs text-slate-800">
                      {card.label}
                    </span>
                    <span className="font-normal text-xs text-slate-500 mt-0.5">
                      {card.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-5 space-y-6">
          {/* KEY RESPONSIBILITIES */}
          {keyResponsibilities.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide">
                KEY RESPONSIBILITIES 
              </h3>
              <ul className="space-y-2.5 font-normal text-sm leading-6 text-slate-600">
                {keyResponsibilities.map((resp, idx) => (
                  <li key={resp || idx} className="flex items-start gap-2.5">
                    <span className="text-slate-400 select-none">•</span>
                    {renderListItem(resp)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* PREFERRED QUALIFICATIONS */}
          {preferredQualifications.length > 0 && (
            <div className="space-y-3">
              <div className="w-full border-t border-slate-200/70" aria-hidden="true" />
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide">
                PREFERRED QUALIFICATIONS
              </h3>
              <ul className="space-y-2.5 font-normal text-sm leading-6 text-slate-600">
                {preferredQualifications.map((pref, idx) => (
                  <li key={pref || idx} className="flex items-start gap-2.5">
                    <span className="text-slate-400 select-none">•</span>
                    {renderListItem(pref)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* BENEFITS & PERKS */}
          {(employeeBenefits.length > 0 || additionalEmployeeBenefits || additionalCompensation) && (
            <div className="space-y-3">
              <div className="w-full border-t border-slate-200/70" aria-hidden="true" />
              <h3 className="font-semibold text-xs text-slate-700 uppercase tracking-wide">
                BENEFITS &amp; PERKS
              </h3>
              {employeeBenefits.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {employeeBenefits.map((b) => (
                    <span
                      key={b}
                      className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/80 text-slate-700 font-medium text-xs capitalize"
                    >
                      ✓ {b.replace(/([A-Z])/g, " $1")}
                    </span>
                  ))}
                </div>
              )}
              {additionalCompensation && (
                <div className="text-[13px] font-inter text-[#475569]">
                  <span className="font-semibold text-[#1E293B]">Additional Compensation: </span>
                  {additionalCompensation}
                </div>
              )}
              {additionalEmployeeBenefits && (
                <div className="text-[13px] font-inter text-[#475569]">
                  <span className="font-semibold text-[#1E293B]">Other Benefits: </span>
                  {additionalEmployeeBenefits}
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* ── MOBILE-ONLY PREVIEW JOB PAGE ── */}
      <div className="lg:hidden mt-8 rounded-[14px] border border-[#E2E8F0] pt-[28px] px-[25px] pb-[25px] bg-white">
        <h3 className="font-inter font-bold text-[11px] leading-[16px] tracking-normal text-[#1E2235] uppercase mb-[13px] whitespace-nowrap">
          {previewTitle}
        </h3>

        <div className="flex flex-col gap-0">
          {metaCards.map((card) => (
            <div key={card.id} className="flex items-center gap-3 py-3">
              <MetaCardIcon card={card} />
              <div className="flex flex-col justify-center">
                <span className="font-inter font-normal text-[10.5px] leading-[100%] uppercase tracking-normal text-[#9CA3AF]">
                  {card.label}
                </span>
                <span className="font-inter font-bold text-[13px] leading-[18px] text-[#1E293B] mt-0.5">
                  {card.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default JobSummary;
