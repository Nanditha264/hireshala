import { memo } from "react";
import { X } from "lucide-react";

const VacancyDetailsModal = ({ isOpen, onClose, vacancy }) => {
  if (!isOpen || !vacancy) return null;

  // Generate clean fallback information if certain fields aren't explicitly provided on a record
  const slug = (vacancy.companyName || "company").toLowerCase().replace(/[^a-z0-9]/g, "");
  const recruiterSlug = (vacancy.recruiterName || "recruiter").toLowerCase().replace(/[^a-z0-9]/g, ".");

  const jobUrl = vacancy.jobUrl || `https://www.${slug}.com/`;
  const qualification = vacancy.qualification || "B.Tech / B.E. or equivalent experience";
  const skills = vacancy.skills || "React, JavaScript, HTML, CSS, Problem Solving";

  const recruiterEmail = vacancy.recruiterEmail || `${recruiterSlug}@${slug}.example`;
  const recruiterMobile = vacancy.recruiterMobile || "+91 98765 21001";
  const recruiterWhatsApp = vacancy.recruiterWhatsApp || "+91 98765 21001";
  const recruiterDesignation = vacancy.recruiterDesignation || "Talent Acquisition Lead";
  const employeeId = vacancy.employeeId || `TM-TA-${vacancy.sNo || 441}`;
  const recruiterWorkLocation = vacancy.recruiterLocation || vacancy.location || "Bengaluru";

  const officialEmail = vacancy.companyEmail || `careers@${slug}.example`;
  const contactNumber = vacancy.companyContact || "+91 80678 90000";
  const website = vacancy.companyWebsite || `https://www.${slug}.com/`;
  const linkedin = vacancy.companyLinkedIn || `https://www.linkedin.com/company/${slug}/`;
  const instagram = vacancy.companyInstagram || `https://www.instagram.com/${slug}/`;
  const yearFounded = vacancy.yearFounded || "1986";
  const headquarters = vacancy.headquarters || `${vacancy.location || "Pune"}, India`;
  const completeAddress =
    vacancy.companyAddress ||
    `${vacancy.companyName} Campus, Tech Park, ${vacancy.location || "Bengaluru"}, India`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto font-['Inter',sans-serif]">
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="fixed inset-0 w-full h-full cursor-default"
      />
      <div className="relative z-10 w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-6 max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="px-6 py-4 sm:py-5 border-b border-slate-100 flex items-start justify-between bg-white shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
              {vacancy.profile} · {vacancy.jobId}
            </h2>
            <p className="text-xs text-[#64748B] mt-1">
              {vacancy.companyName} · {vacancy.category}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] transition cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-white">
          {/* 1. Basic Vacancy Information */}
          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-2xs">
            <div className="bg-[#F8FAFC] px-5 py-3 border-b border-[#F1F5F9] font-bold text-xs text-[#0F172A] select-none">
              1. Basic Vacancy Information
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-6">
                {/* Row 1 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Job ID
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.jobId}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Profile
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.profile}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Category
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.category}</p>
                </div>

                {/* Row 2 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Company Name
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.companyName}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Company Type
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.companyType}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Location
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.location}</p>
                </div>

                {/* Row 3 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Work Mode
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.workMode}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Number of Openings
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.numberOfOpenings}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Eligibility
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.freshersOrExperienced}</p>
                </div>

                {/* Row 4 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Experience
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.minExperience}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Stipend / Salary
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.ctc}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Posted Date
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.postedDate}</p>
                </div>

                {/* Row 5 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Closing Date
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.closingDate}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Job URL
                  </span>
                  <a
                    href={jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#2563EB] hover:underline break-all"
                  >
                    {jobUrl}
                  </a>
                </div>
              </div>

              {/* Sub-sections: Description, Qualification, Skills */}
              <div className="pt-3 border-t border-[#F1F5F9] space-y-3.5">
                <div>
                  <span className="block text-xs font-bold text-[#0F172A] mb-1">
                    Job Description
                  </span>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {vacancy.description}
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-bold text-[#0F172A] mb-1">
                    Qualification
                  </span>
                  <p className="text-xs text-[#475569]">{qualification}</p>
                </div>

                <div>
                  <span className="block text-xs font-bold text-[#0F172A] mb-1">
                    Skills
                  </span>
                  <p className="text-xs text-[#475569]">{skills}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Recruiter Information */}
          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-2xs">
            <div className="bg-[#F8FAFC] px-5 py-3 border-b border-[#F1F5F9] font-bold text-xs text-[#0F172A] select-none">
              2. Recruiter Information
            </div>
            <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-6">
                {/* Row 1 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Recruiter Name
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.recruiterName}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Recruiter ID
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.recruiterId}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Email ID
                  </span>
                  <p className="text-xs font-bold text-[#0F172A] break-all">{recruiterEmail}</p>
                </div>

                {/* Row 2 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Mobile Number
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{recruiterMobile}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    WhatsApp Number
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{recruiterWhatsApp}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Designation
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{recruiterDesignation}</p>
                </div>

                {/* Row 3 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Employee ID
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{employeeId}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Work Location
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{recruiterWorkLocation}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Company Details */}
          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-2xs">
            <div className="bg-[#F8FAFC] px-5 py-3 border-b border-[#F1F5F9] font-bold text-xs text-[#0F172A] select-none">
              3. Company Details
            </div>
            <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-6">
                {/* Row 1 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Company Name
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{vacancy.companyName}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Official Email
                  </span>
                  <p className="text-xs font-bold text-[#0F172A] break-all">{officialEmail}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Contact Number
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{contactNumber}</p>
                </div>

                {/* Row 2 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Website
                  </span>
                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#2563EB] hover:underline break-all"
                  >
                    {website}
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    LinkedIn
                  </span>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#2563EB] hover:underline break-all"
                  >
                    {linkedin}
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Instagram
                  </span>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#2563EB] hover:underline break-all"
                  >
                    {instagram}
                  </a>
                </div>

                {/* Row 3 */}
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Year Founded
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{yearFounded}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Headquarters
                  </span>
                  <p className="text-xs font-bold text-[#0F172A]">{headquarters}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Complete Address
                  </span>
                  <p className="text-xs font-bold text-[#0F172A] leading-relaxed">
                    {completeAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(VacancyDetailsModal);
