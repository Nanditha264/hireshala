import { useState } from "react";
import { Building2, X, Image as ImageIcon } from "lucide-react";
import { ProfileSection, DetailItem } from "./ProfileSection";
import defaultCompanyLogo from "../../../../assets/images/company_logo.svg";

const CompanyDetails = ({ data, onEdit }) => {
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);

  if (!data) return null;

  const logoFileName = "Company Logo";

  // Use logo URL from API or fallback to default
  const logoSrc = data.logo || defaultCompanyLogo;

  const handleView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLogoModalOpen(true);
  };

  return (
    <>
      <ProfileSection title="Company Details" icon={Building2} onEdit={onEdit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 md:gap-x-24 lg:gap-x-32 gap-y-6 sm:gap-y-7">
          {/* Row 1 */}
          <DetailItem
            label="Organization Name"
            value={data.organizationName || "—"}
          />
          <DetailItem
            label="Official E-Mail"
            value={data.officeEmail || data.officialEmail || "—"}
          />

          {/* Row 2: Company Logo with View button */}
          <div className="sm:col-span-2 min-w-0">
            <p className="text-[11px] sm:text-xs font-medium text-[#9CA3AF] mb-1">
              Company Logo
            </p>
            <div className="flex items-center gap-3">
              {/* Logo thumbnail preview */}
              {data.logo ? (
                <img
                  src={data.logo}
                  alt="Company Logo"
                  className="w-10 h-10 object-contain border border-slate-200 rounded"
                />
              ) : (
                <div className="w-10 h-10 bg-slate-100 border border-slate-200 rounded flex items-center justify-center">
                  <ImageIcon size={20} className="text-slate-400" />
                </div>
              )}
              <div className="flex items-center gap-2">
                <span className="font-inter font-semibold text-[14px] leading-[20px] tracking-[0px] text-[#1F2937] break-words">
                  {logoFileName}
                </span>
                <button
                  type="button"
                  onClick={handleView}
                  className="text-[#3B82F6] hover:text-[#1D4ED8] text-[12px] font-semibold text-sm cursor-pointer ml-2 transition-colors"
                >
                  View
                </button>
              </div>
            </div>
          </div>

          {/* Row 3: Company Description */}
          <div className="sm:col-span-2">
            <DetailItem
              label="Company Description"
              value={data.companyDescription || "—"}
            />
          </div>

          {/* Row 4: Contact Number & Location */}
          <DetailItem label="Contact Number" value={data.contactNo || "—"} />
          <DetailItem label="Location" value={data.location || "—"} />

          {/* Row 5: LinkedIn & Instagram */}
          <DetailItem label="LinkedIn" value={data.linkedin || "—"} />
          <DetailItem label="Instagram" value={data.instagram || "—"} />

          {/* Row 6: Twitter & Facebook */}
          <DetailItem label="Twitter" value={data.twitter || "—"} />
          <DetailItem label="Facebook" value={data.facebook || "—"} />

          {/* Row 7: Website Link & Registration Date */}
          <DetailItem label="Website Link" value={data.websiteUrl || "—"} />
          <DetailItem
            label="Company Registration Date"
            value={data.companyRegistrationDate || data.registrationDate || "—"}
          />
        </div>
      </ProfileSection>

      {/* Company Logo Preview Modal */}
      {isLogoModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsLogoModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition cursor-pointer"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-4 self-start">
              Company Logo Preview
            </h3>

            <div className="w-full h-56 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center overflow-hidden p-4">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt="Company Logo"
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-400">
                  <ImageIcon size={48} strokeWidth={1.5} />
                  <span className="text-sm font-medium">{logoFileName}</span>
                </div>
              )}
            </div>

            <p className="mt-3 text-xs text-slate-500 font-medium">
              {logoFileName}
            </p>

            <button
              type="button"
              onClick={() => setIsLogoModalOpen(false)}
              className="mt-5 w-full py-2.5 bg-[#0D5BEB] text-white rounded-xl font-semibold text-sm hover:bg-[#0B4FCB] transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CompanyDetails;
