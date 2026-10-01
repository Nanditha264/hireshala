import { useState, useEffect } from "react";
import { Star, Share2, Check, ChevronDown, ArrowLeft } from "lucide-react";
import LogoAvatar from "./LogoAvatar";
import Section from "./Section";
import BulletList from "./BulletList";
import ShareApplyModal from "../../../../../components/Common_ui/Modal/ShareApplyModal";
import ConfirmManagedHiringModal from "../../../../../components/Common_ui/Modal/ConfirmManagedHiringModal";
import { Link, useNavigate } from "react-router-dom";
import { getCandidateApplications } from "../../../../../services/candidate/applicationServices";
import { isDeadlineExpired } from "../../../../../utils/helper/opportunityFormatter";

const loadAppliedIdsFromStorage = () => {
  try {
    const stored = localStorage.getItem("hireshala_applied_ids");
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch (err) {
    // Ignore localStorage access errors (e.g. disabled storage or private browsing mode)
    return new Set();
  }
};

const saveAppliedIdsToStorage = (idsSet) => {
  try {
    localStorage.setItem("hireshala_applied_ids", JSON.stringify(Array.from(idsSet)));
  } catch (err) {
    // Ignore localStorage access errors (e.g. disabled storage or private browsing mode)
  }
};

const formatWorkModeDisplay = (mode) => {
  if (!mode) return "-";
  const m = String(mode).toUpperCase();
  if (m === "REMOTE") return "Remote";
  if (m === "HYBRID") return "Hybrid";
  if (m === "OPEN_TO_ALL" || mode === "Open to all") return "Open to all";
  if (m === "ONSITE" || m === "WORK_FROM_OFFICE" || m.includes("OFFICE") || mode === "Work From Office" || mode === "Work from office") {
    return "On-site";
  }
  return mode;
};

const formatDisplayDate = (val, fallback = "-") => {
  if (!val) return fallback;
  if (typeof val === "string" && /^\d{2}\/\d{2}\/\d{4}$/.test(val)) return val;
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const parseListItems = (val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") return val.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
};

const parseItemLabel = (item) => {
  if (!item) return "";
  if (typeof item === "object") return item.label || item.name || item.title || JSON.stringify(item);
  return String(item);
};

const cleanLocStr = (val) => {
  if (!val || val === "-") return "-";
  const rawStr = typeof val === "string" ? val : (val?.city || "-");
  const cleaned = rawStr.replace(/^location:\s*/i, "").trim();
  if (!cleaned) return "-";
  const parts = cleaned.split(",").map((p) => p.trim()).filter(Boolean);
  const unique = parts.filter(
    (p, index) => parts.findIndex((x) => x.toLowerCase() === p.toLowerCase()) === index
  );
  return unique.join(", ") || "-";
};

const getKeyFacts = (item, isJob, normalizedWorkMode) => {
  const formattedLoc = cleanLocStr(item.location);
  if (isJob) {
    return [
      ["Position", item.title || "-"],
      ["Type", item.type || "Full-Time"],
      ["Compensation", item.compensation || "-"],
      ["Location", formattedLoc],
      ["Work Mode", formatWorkModeDisplay(item.workMode)],
      ["Experience", item.experience || "-"],
      ["Job Category", item.jobCategory || "-"],
      ["Department", item.department || "-"],
    ];
  }
  return [
    ["Position", item.title || "-"],
    ["Type", "Internship"],
    ["Stipend", item.stipend || "-"],
    ["Location", formattedLoc],
    ["Work Mode", normalizedWorkMode],
    ["Duration", item.duration || "-"],
    ["Department", item.department || "-"],
    ["Internship Type", item.internshipType || "-"],
  ];
};

const getDates = (item) => [
  ["Post Date", formatDisplayDate(item.postDate || item.datePosted || item.createdAt || item.publishedAt, "Recently")],
  ["Application Deadline", formatDisplayDate(item.deadline || item.applicationDeadline || item.applicationEndDate, "N/A")],
  ["Number Of Opening", item.openings ?? item.numberOfOpenings ?? "-"],
  ["Start Date", formatDisplayDate(item.startDate, "Immediate")],
];

const getBenefitsList = (item) => {
  if (Array.isArray(item.benefits) && item.benefits.length > 0) return item.benefits;
  if (Array.isArray(item.employeeBenefits) && item.employeeBenefits.length > 0) return item.employeeBenefits;
  if (Array.isArray(item.perks) && item.perks.length > 0) return item.perks;
  if (typeof item.benefits === "string") return parseListItems(item.benefits);
  if (typeof item.perks === "string") return parseListItems(item.perks);
  return [];
};

/**
 * OpportunityDetailPanel
 *
 * Shared detail panel used by BOTH the Internship and Job explore pages.
 * `type` controls the small differences: apply link, "Type" field,
 * and a couple of field labels (Stipend vs Compensation, Duration vs Experience).
 */
export default function OpportunityDetailPanel({ item, type = "internship" }) {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [showFullDetails, setShowFullDetails] = useState(false);
  const navigate = useNavigate();
  const [isConfirmManagedOpen, setIsConfirmManagedOpen] = useState(false);

  const workModeStr = String(item.workMode || item.mode || "").toLowerCase();
  const isManagedHiring =
    workModeStr.includes("managed") ||
    Boolean(item.isManaged) ||
    String(item.badge || "").toLowerCase().includes("managed");

  const [appliedIds, setAppliedIds] = useState(loadAppliedIdsFromStorage);

  useEffect(() => {
    getCandidateApplications().then((res) => {
      if (!res?.success) return;
      const d = res.data?.data || res.data || {};
      const appsList = Array.isArray(d) ? d : d.applications || d.data?.applications || [];
      const ids = new Set();
      appsList.forEach((app) => {
        const jId = app.jobId?._id || app.jobId;
        const iId = app.internshipId?._id || app.internshipId;
        if (jId) ids.add(String(jId));
        if (iId) ids.add(String(iId));
      });
      setAppliedIds((prev) => {
        const next = new Set([...prev, ...ids]);
        saveAppliedIdsToStorage(next);
        return next;
      });
    });
  }, []);

  if (!item) {
    return (
      <div className="h-full min-h-0 w-full min-w-0 flex items-center justify-center bg-white rounded-xl border border-gray-200 text-sm text-gray-500">
        {type === "job" ? "No job selected" : "No internship selected"}
      </div>
    );
  }

  const isJob = type === "job";
  const applyPath = isJob
    ? "/student/opportunities/explore-job/apply"
    : "/student/opportunities/explore-opprtunity/apply";
  const shareLabel = isJob ? "Share job" : "Share internship";

  const currentId = String(item._id || item.id || item.slug || "");
  const isApplied = Boolean(item.isApplied || item.hasApplied || appliedIds.has(currentId));
  const isExpired = isDeadlineExpired(item);

  const normalizedWorkMode = formatWorkModeDisplay(item.workMode);
  const keyFacts = getKeyFacts(item, isJob, normalizedWorkMode);
  const dates = getDates(item);

  const detailSections = (
    <>
      <Section title="About the Role">
        {/<[a-z][\s\S]*>/i.test(String(item.about || item.aboutTheRole || "")) ? (
          <div
            className="mb-4 text-xs text-black leading-5 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-5"
            dangerouslySetInnerHTML={{ __html: item.about || item.aboutTheRole }}
          />
        ) : (
          <p
            className="mb-4"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "20px",
              color: "#000000",
            }}
          >
            {item.about || item.aboutTheRole || "-"}
          </p>
        )}
        <div
          className="space-y-1"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "20px",
            color: "#000000",
          }}
        >
          {keyFacts.map(([label, val]) => (
            <p key={label}>
              <span className="font-semibold">{label}:</span> {val}
            </p>
          ))}
        </div>
      </Section>

      <Section>
        <div
          className="space-y-1"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "20px",
            color: "#000000",
          }}
        >
          {dates.map(([label, val]) => (
            <p key={label}>
              <span className="font-semibold">{label}:</span> {val}
            </p>
          ))}
        </div>
      </Section>

      {item.hiringHighlights && item.hiringHighlights.length > 0 && (
        <Section title="Hiring Highlights">
          <BulletList items={item.hiringHighlights} />
        </Section>
      )}

      <Section title="Skills Required">
        <div className="flex flex-wrap gap-2">
          {parseListItems(item.skills).map((s, idx) => {
            const label = parseItemLabel(s);
            if (!label) return null;
            return (
              <span
                key={`${label}-${idx}`}
                className="text-xs rounded-full border bg-[#E0E7FF] text-[#2253E4] border-[#93A5FD] px-4 py-1.5 font-semibold lg:bg-blue-50 lg:text-blue-700 lg:border-blue-100 lg:px-3 lg:py-1 lg:font-medium"
              >
                {label}
              </span>
            );
          })}
        </div>
      </Section>

      <Section title="Role Responsibilities">
        <BulletList items={item.responsibilities || item.roleResponsibilities || []} />
      </Section>

      <Section title="Requirements">
        <BulletList items={item.requirements || []} />
      </Section>

      <Section title="Preferred Qualifications">
        <BulletList items={item.preferred || item.preferredQualifications || []} />
      </Section>

      <Section title="Eligibility">
        <BulletList items={item.eligibility || []} />
      </Section>

      <Section title="Benefits & Perks">
        <div className="grid grid-cols-2 gap-y-2 gap-x-4">
          {getBenefitsList(item).map((b, idx) => {
            const label = parseItemLabel(b);
            if (!label) return null;
            return (
              <span key={`${label}-${idx}`} className="flex items-center gap-2 text-sm text-gray-700">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                {label}
              </span>
            );
          })}
        </div>
      </Section>

      {item.additionalCompensation && (
        <Section title="Additional Compensation">
          {/<[a-z][\s\S]*>/i.test(String(item.additionalCompensation)) ? (
            <div
              className="text-xs text-gray-800 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: item.additionalCompensation }}
            />
          ) : (
            <p className="text-xs text-gray-800">{item.additionalCompensation}</p>
          )}
        </Section>
      )}

      {item.additionalEmployeeBenefits && (
        <Section title="Additional Employee Benefits">
          {/<[a-z][\s\S]*>/i.test(String(item.additionalEmployeeBenefits)) ? (
            <div
              className="text-xs text-gray-800 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: item.additionalEmployeeBenefits }}
            />
          ) : (
            <p className="text-xs text-gray-800">{item.additionalEmployeeBenefits}</p>
          )}
        </Section>
      )}

      {item.additionalInfo && (
        <Section title="Additional Information">
          {/<[a-z][\s\S]*>/i.test(String(item.additionalInfo)) ? (
            <div
              className="text-xs text-gray-800 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: item.additionalInfo }}
            />
          ) : (
            <p className="text-xs text-gray-800">{item.additionalInfo}</p>
          )}
        </Section>
      )}

      {item.gains && item.gains.length > 0 && (
        <Section title="What You'll Gain">
          <BulletList items={item.gains} />
        </Section>
      )}
    </>
  );

  const headerBlock = (
    <div className="flex-shrink-0 flex items-center justify-between gap-2 md:gap-3 p-4 md:p-5 border-b border-gray-100 bg-white">
      <div className="flex gap-2 md:gap-3 min-w-0 items-center flex-1">
        <LogoAvatar item={item} size={40} className="md:!w-[44px] md:!h-[44px] flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="text-sm md:text-lg font-bold text-gray-900 truncate">{item.title || "-"}</h2>
          <div className="flex items-center gap-2 mt-1 text-[11px] md:text-sm text-gray-500 min-w-0">
            <p className="truncate min-w-0">{item.company || "-"}</p>
            <div className="flex items-center gap-1 flex-shrink-0 whitespace-nowrap">
              <Star className="w-3.5 h-3.5 md:w-4 md:h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-gray-700">{item.rating || item.companyRating || "4.6"}</span>
              <span className="text-gray-400">
                · {(() => {
                  const r = item.reviews || item.companyReviews || item.reviewCount || "3.6k Reviews";
                  return String(r).includes("Reviews") ? r : `${r} Reviews`;
                })()}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 md:gap-2 flex-shrink-0">
        {isExpired ? (
          <button
            disabled
            type="button"
            className="text-gray-500 bg-gray-100 border border-gray-300 text-[11px] md:text-sm font-semibold px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg whitespace-nowrap cursor-not-allowed opacity-80"
          >
            Closed
          </button>
        ) : isApplied ? (
          <button
            disabled
            type="button"
            className="text-emerald-700 bg-emerald-50 border border-emerald-300 text-[11px] md:text-sm font-semibold px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg whitespace-nowrap flex items-center justify-center gap-1.5 cursor-default opacity-90"
          >
            <Check className="w-4 h-4 text-emerald-600" />
            Applied
          </button>
        ) : isManagedHiring ? (
          <button
            type="button"
            onClick={() => setIsConfirmManagedOpen(true)}
            className="text-white text-[11px] md:text-sm font-semibold px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg whitespace-nowrap bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-center cursor-pointer"
          >
            Apply Now
          </button>
        ) : (
          <Link
            to={applyPath}
            state={{ selectedSlug: item.slug || item._id || item.id, jobData: item }}
            className="text-white text-[11px] md:text-sm font-semibold px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg whitespace-nowrap bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-center"
          >
            Apply Now
          </Link>
        )}
        <button
          type="button"
          onClick={() => setIsShareModalOpen(true)}
          className="flex items-center justify-center gap-1 md:gap-1.5 border border-blue-200 text-blue-700 text-[11px] md:text-sm font-semibold px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg whitespace-nowrap"
          aria-label={shareLabel}
        >
          <Share2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
          Share
        </button>
      </div>
    </div>
  );

  return (
    <div className="lg:h-[464px] min-h-0 w-full min-w-0 flex flex-col bg-white rounded-xl border border-gray-200">
      {/* header */}
      {headerBlock}

      {/* scrollable body — collapsed preview (mobile) / full scroll (desktop) */}
      <div
        className="lg:flex-1 lg:min-h-0 lg:basis-0 lg:overflow-y-auto p-4 md:p-5 pb-10 overscroll-contain max-h-[420px] overflow-hidden lg:max-h-none"
        style={{ WebkitOverflowScrolling: "touch", overscrollBehavior: "contain" }}
      >
        {detailSections}
      </div>

      {/* Mobile-only trigger: opens full-page overlay instead of expanding inline */}
      <button
        type="button"
        onClick={() => setShowFullDetails(true)}
        className="lg:hidden w-full flex items-center justify-center gap-2 py-3 border-t border-gray-100 bg-white"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: "12px",
          lineHeight: "26px",
          color: "#0752FF",
        }}
      >
        <span>View full details</span>
        <ChevronDown style={{ width: 17, height: 17, color: "#2253E4", strokeWidth: 1.5 }} />
      </button>

      {/* Mobile-only full-page overlay — desktop untouched */}
      {showFullDetails && (
        <div
          className="lg:hidden fixed inset-0 z-[100] bg-white overflow-y-auto"
          style={{ paddingTop: 64 }} // clears the app's fixed top navbar so the Back button isn't hidden under it
        >
          {/* top bar with Back — exact figma spec, back = collapse to "View full details" state */}
          <div
            className="bg-white flex flex-col items-start"
            style={{ padding: "4px 16px", width: "100%", minHeight: 41.33 }}
          >
            <button
              type="button"
              onClick={() => setShowFullDetails(false)}
              aria-label="Back to details"
              style={{
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                padding: "6px 12px",
                gap: 6,
                width: 76.33,
                height: 33.33,
                background: "rgba(255, 255, 255, 0.5)",
                border: "0.666667px solid #0E6FFD",
                borderRadius: 8,
              }}
            >
              <ArrowLeft
                style={{ width: 14, height: 14, color: "#0E6FFD", strokeWidth: 1.5 }}
              />
              <span
                style={{
                  width: 31,
                  height: 20,
                  fontFamily: "'Inter', sans-serif",
                  fontStyle: "normal",
                  fontWeight: 500,
                  fontSize: "13px",
                  lineHeight: "20px",
                  textAlign: "center",
                  color: "#0E6FFD",
                }}
              >
                Back
              </span>
            </button>
          </div>

          {/* Header card — logo, title, rating (left) + Apply Now / Share (right) */}
          <div className="bg-white relative border border-[#DDDEE6] px-[10px] pt-[14px] pb-[12px]">
            <div className="flex items-start justify-between gap-3">
              {/* logo + title/company/rating */}
              <div className="flex items-center gap-3 min-w-0 max-w-[274px]">
                <LogoAvatar
                  item={item}
                  size={50}
                  className="rounded-[12px] border border-gray-100 shadow-sm flex-shrink-0"
                />
                <div className="flex flex-col min-w-0 max-w-[222px]">
                  <h2 className="truncate font-inter font-bold text-[14px] leading-[22px] text-[#111827]">
                    {item.title || "-"}
                  </h2>
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="truncate font-inter font-normal text-[11px] leading-[15px] text-[#6B7280]">
                      {item.company || "-"}
                    </span>
                    <span className="flex items-center gap-[2px] flex-shrink-0">
                      <Star className="w-3 h-3 fill-[#EAB308] text-[#EAB308]" />
                      <span className="font-inter font-medium text-[11px] leading-[15px] text-[#EAB308]">
                        {item.rating || item.companyRating || "4.6"}
                      </span>
                    </span>
                    <span className="flex-shrink-0 font-inter font-normal text-[11px] leading-[16px] text-[#99A1AF]">
                      {(() => {
                        const r = item.reviews || item.companyReviews || item.reviewCount || "3.6k Reviews";
                        return String(r).includes("Reviews") ? r : `${r} Reviews`;
                      })()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Apply Now + Share stacked */}
              <div className="flex flex-col gap-2 flex-shrink-0 w-[80px]">
                {isExpired ? (
                  <button
                    disabled
                    type="button"
                    className="flex items-center justify-center text-gray-500 bg-gray-100 border border-gray-300 font-semibold text-[11px] w-[80px] h-[30px] rounded-[6px] cursor-not-allowed opacity-80"
                  >
                    Closed
                  </button>
                ) : isApplied ? (
                  <button
                    disabled
                    type="button"
                    className="flex items-center justify-center text-emerald-700 bg-emerald-50 border border-emerald-300 gap-1 font-semibold text-[11px] w-[80px] h-[30px] rounded-[6px]"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Applied
                  </button>
                ) : isManagedHiring ? (
                  <button
                    type="button"
                    onClick={() => setIsConfirmManagedOpen(true)}
                    className="flex items-center justify-center text-white w-[80px] h-[30px] bg-gradient-to-l from-[#005EF7] to-[#013997] shadow-xs rounded-[6px] font-inter font-semibold text-[12px] leading-[24px] cursor-pointer"
                  >
                    Apply Now
                  </button>
                ) : (
                  <Link
                    to={applyPath}
                    state={{ selectedSlug: item.slug || item._id || item.id, jobData: item }}
                    className="flex items-center justify-center text-white w-[80px] h-[30px] bg-gradient-to-l from-[#005EF7] to-[#013997] shadow-xs rounded-[6px] font-inter font-semibold text-[12px] leading-[24px]"
                  >
                    Apply Now
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setIsShareModalOpen(true)}
                  className="flex items-center justify-center gap-1.5 w-[80px] h-[30px] bg-white/50 border border-[#0045B8] rounded-[6px]"
                >
                  <Share2 className="w-[14px] h-[14px] text-[#0E6FFD]" />
                  <span className="font-inter font-semibold text-[12px] leading-[20px] text-[#0E6FFD]">
                    Share
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* full, non-truncated content */}
          <div className="p-4 bg-white">{detailSections}</div>
        </div>
      )}

      <ShareApplyModal
        title={item.title}
        company={item.company}
        logo={item.logo}
        badge={item.badge}
        shareUrl={window.location.href}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      <ConfirmManagedHiringModal
        isOpen={isConfirmManagedOpen}
        onClose={() => setIsConfirmManagedOpen(false)}
        opportunity={item}
        onConfirmSuccess={(oppItem) => {
          navigate(applyPath, {
            state: { selectedSlug: oppItem?.slug || oppItem?._id || oppItem?.id, jobData: oppItem, internshipData: oppItem }
          });
        }}
      />
    </div>
  );
}