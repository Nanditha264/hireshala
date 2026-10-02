import { useMemo, useState, useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { workModeBucket } from "../data/Internships";
import SearchFilter from "./SearchFilter";
import InternshipListPanel from "./InternshipListPanel";
import OpportunityDetailPanel from "./OpportunityDetailPanel";
import { getPublicJobById } from "../../../../../services/jobs/publicJobService"
import { getPublicInternshipById } from "../../../../../services/internship/publicInternshipService";
import { formatStipendOrSalary, isDeadlineExpired } from "../../../../../utils/helper/opportunityFormatter";

// --- HELPER UTILITIES ---
const matchesSearchFilter = (entry, filter, search, searchFields = []) => {
  if (!entry) return false;
  if (isDeadlineExpired(entry)) return false;
  const matchesFilter = filter === "all" || workModeBucket(entry?.workMode) === filter;
  const rawQuery = (search || "").trim().toLowerCase();
  if (!rawQuery) return matchesFilter;

  const searchTerms = rawQuery.split(/\s+/);
  const searchableText = (searchFields || [])
    .map((field) => entry[field])
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const matchesSearch = searchTerms.every((term) => searchableText.includes(term));
  return matchesFilter && matchesSearch;
};

const findSelectedEntry = (filtered, selectedSlug) => {
  if (!filtered || filtered.length === 0) return null;
  const validFiltered = filtered.filter(Boolean);
  if (validFiltered.length === 0) return null;
  if (!selectedSlug) return validFiltered[0];

  const slugStr = String(selectedSlug);
  const matched = validFiltered.find((entry) => {
    if (!entry) return false;
    const entryId = String(entry._id || entry.id || entry.slug || "");
    if (entryId === slugStr || entry.slug === selectedSlug || String(entry.id) === slugStr) return true;
    const prefix = slugStr.split("-")[0];
    return prefix && entry.title?.toLowerCase().includes(prefix.toLowerCase());
  });

  return matched || validFiltered[0] || null;
};

const formatSalaryPackage = (pkg) => {
  return formatStipendOrSalary(pkg, "");
};

const formatStipendString = (stipend, internshipType = "") => {
  return formatStipendOrSalary(stipend, "month", internshipType);
};

const formatLocationStr = (location, fallback = "India") => {
  if (!location) return fallback;
  if (typeof location === "string") return location;
  const city = location.city || "";
  const state = location.state ? `, ${location.state}` : "";
  return `${city}${state}` || fallback;
};

const resolveArrayField = (primaryArr, secondaryArr, defaultArr) => {
  if (Array.isArray(primaryArr) && primaryArr.length > 0) return primaryArr;
  if (Array.isArray(secondaryArr) && secondaryArr.length > 0) return secondaryArr;
  return defaultArr;
};

const formatFormattedDate = (dateVal, fallbackVal) => {
  if (!dateVal) return fallbackVal;
  if (typeof dateVal === "string") {
    const trimmed = dateVal.trim();
    if (!trimmed || trimmed === "Recently" || trimmed === "N/A") return fallbackVal;
    const dmyMatch = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmyMatch) {
      const day = String(dmyMatch[1]).padStart(2, "0");
      const month = String(dmyMatch[2]).padStart(2, "0");
      const year = dmyMatch[3];
      return `${day}/${month}/${year}`;
    }
    const ymdMatch = trimmed.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (ymdMatch) {
      const year = ymdMatch[1];
      const month = String(ymdMatch[2]).padStart(2, "0");
      const day = String(ymdMatch[3]).padStart(2, "0");
      return `${day}/${month}/${year}`;
    }
  }

  const d = new Date(dateVal);
  if (!Number.isNaN(d.getTime())) {
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  return fallbackVal;
};

const mapJobWorkMode = (mode) => {
  if (mode === "REMOTE") return "Remote";
  if (mode === "HYBRID") return "Hybrid";
  return "On-site";
};

const formatEmploymentTypeDisplay = (empType, fallbackType) => {
  if (!empType) return fallbackType || "Full-Time";
  return empType === "FULL_TIME" ? "Full-Time" : empType;
};

const DEFAULT_JOB_DEFAULTS = {
  skills: ["React.js", "JavaScript", "Node.js", "AWS"],
  responsibilities: [
    "Design, develop, and maintain scalable web applications.",
    "Collaborate with cross-functional teams to define and ship new features.",
    "Write clean, maintainable code and participate in code reviews.",
  ],
  requirements: [
    "Bachelor's degree in Computer Science or related field.",
    "Familiarity with JavaScript, React and Node.js.",
  ],
  preferred: ["Internship or project experience building web apps."],
  eligibility: ["Open to freshers and early-career engineers."],
  benefits: ["Health Insurance", "Flexible Work Hours", "Certificate"],
  gains: ["Full-time product development experience", "Mentorship and growth opportunities"],
};

const buildDetailedJobItem = (j, selected) => {
  if (!j) return selected || null;
  const wm = mapJobWorkMode(j?.workMode);
  const sal = formatSalaryPackage(j?.package);
  const loc = formatLocationStr(j.location, selected?.location);
  const compName =
    j.companyId?.companyName ||
    j.companyId?.organizationName ||
    j.companyId?.name ||
    j.companyName ||
    (j.company !== "HireShala Partner" ? j.company : null) ||
    j.companyDetails?.companyName ||
    j.recruiterId?.companyName ||
    j.organizationName ||
    (selected?.company !== "HireShala Partner" ? selected?.company : null) ||
    "HireShala";
  const isManaged = j.postedByType === "MANAGED_BY_HIRESHALA";
  const badgeText = isManaged ? "Managed by HireShala" : "Posted Directly by Company";

  const resp = resolveArrayField(j.roleResponsibilities, selected?.roleResponsibilities, DEFAULT_JOB_DEFAULTS.responsibilities);
  const reqs = resolveArrayField(j.requirements, selected?.requirements, DEFAULT_JOB_DEFAULTS.requirements);
  const pref = resolveArrayField(j.preferredQualifications, selected?.preferredQualifications, DEFAULT_JOB_DEFAULTS.preferred);
  const elig = resolveArrayField(j.eligibility, selected?.eligibility, DEFAULT_JOB_DEFAULTS.eligibility);
  const skls = resolveArrayField(j.skills, selected?.skills, DEFAULT_JOB_DEFAULTS.skills);
  const bnft = resolveArrayField(j.employeeBenefits, selected?.employeeBenefits, DEFAULT_JOB_DEFAULTS.benefits);
  const gns = resolveArrayField(j.gains, selected?.gains, DEFAULT_JOB_DEFAULTS.gains);

  const postedDate = formatFormattedDate(j.createdAt || j.publishedAt, selected?.postedDate || "Recently");
  const postDate = formatFormattedDate(j.publishedAt || j.createdAt, selected?.postDate || "Recently");
  const deadline = formatFormattedDate(j.applicationEndDate, selected?.deadline || "N/A");
  const displayType = formatEmploymentTypeDisplay(j.employmentType, selected?.type);
  const aboutText = j.aboutTheRole || selected?.aboutTheRole || selected?.about || selected?.description || "Join our team to build scalable, high-quality software products.";

  return {
    ...selected,
    id: j._id,
    _id: j._id,
    slug: j._id,
    title: j.title || selected?.title,
    company: compName,
    location: loc,
    workMode: wm,
    salary: sal,
    package: sal,
    stipend: undefined,
    compensation: sal,
    experience: j.experience || selected?.experience || "0-1 Years",
    duration: selected?.duration || undefined,
    badge: badgeText,
    isManaged,
    aboutTheRole: aboutText,
    about: aboutText,
    description: aboutText,
    roleResponsibilities: resp,
    responsibilities: resp,
    requirements: reqs,
    preferredQualifications: pref,
    preferred: pref,
    eligibility: elig,
    skills: skls,
    employeeBenefits: bnft,
    benefits: bnft,
    gains: gns,
    additionalEmployeeBenefits: j.additionalEmployeeBenefits || selected?.additionalEmployeeBenefits || "",
    additionalCompensation: j.additionalCompensation || selected?.additionalCompensation || "",
    additionalInfo: j.additionalInfo || selected?.additionalInfo || "",
    hiringHighlights: j.hiringHighlights || selected?.hiringHighlights || [],
    numberOfOpenings: j.numberOfOpenings || selected?.numberOfOpenings || 1,
    openings: j.numberOfOpenings || selected?.openings || 1,
    postedDate,
    postDate,
    deadline,
    department: j.department || selected?.department || "Engineering",
    jobCategory: j.category || selected?.jobCategory || "Engineering",
    employmentType: j.employmentType || selected?.employmentType || "FULL_TIME",
    type: displayType,
    opportunityType: "JOB",
    rawJob: j,
  };
};

const buildDetailedInternshipItem = (item, selected) => {
  if (!item) return selected || null;
  const stipendStr = formatStipendString(item?.stipend);
  const loc = formatLocationStr(item?.location, selected?.location);
  const compName = item?.companyId?.companyName || item?.companyName || selected?.company || "HireShala Partner";
  const isManaged = item?.postedByType === "MANAGED_BY_HIRESHALA";
  const badgeText = isManaged ? "Managed by HireShala" : "Posted Directly by Company";

  const resp = item.rolesAndResponsibilities
    ? [item.rolesAndResponsibilities]
    : resolveArrayField(selected?.roleResponsibilities, null, ["Work on real-world projects and learn software development lifecycle."]);

  const reqs = item.requirements
    ? [item.requirements]
    : resolveArrayField(selected?.requirements, null, ["Strong willingness to learn and work with team."]);

  const pref = item.preferredQualification
    ? [item.preferredQualification]
    : resolveArrayField(selected?.preferredQualifications, null, []);

  const elig = item.eligibility
    ? [item.eligibility]
    : resolveArrayField(selected?.eligibility, null, ["College students or fresh graduates."]);

  const skls = item.skills || selected?.skills || [];
  const bnft = item.perks || selected?.employeeBenefits || selected?.perks || [];
  const postedDate = formatFormattedDate(item.createdAt, selected?.postedDate || "Recently");
  const postDate = formatFormattedDate(item.createdAt, selected?.postDate || "Recently");
  const deadline = formatFormattedDate(item.applicationDeadline, selected?.deadline || "N/A");
  const workMode = mapJobWorkMode(item.workMode);
  const aboutText = item.aboutRole || selected?.aboutTheRole || selected?.about || selected?.description || "Join our team for an exciting internship experience.";

  return {
    ...selected,
    id: item._id,
    _id: item._id,
    slug: item._id,
    title: item.title || selected?.title,
    company: compName,
    location: loc,
    workMode,
    salary: stipendStr,
    package: undefined,
    stipend: stipendStr,
    compensation: stipendStr,
    duration: item.internshipDuration || selected?.duration || "3 Months",
    experience: selected?.experience || undefined,
    badge: badgeText,
    isManaged,
    aboutTheRole: aboutText,
    about: aboutText,
    description: aboutText,
    roleResponsibilities: resp,
    responsibilities: resp,
    requirements: reqs,
    preferredQualifications: pref,
    preferred: pref,
    eligibility: elig,
    skills: skls,
    employeeBenefits: bnft,
    benefits: bnft,
    perks: bnft,
    additionalEmployeeBenefits: item.additionalPerks || selected?.additionalEmployeeBenefits || "",
    additionalInfo: item.additionalInfo || selected?.additionalInfo || "",
    numberOfOpenings: item.numberOfOpenings || selected?.numberOfOpenings || 1,
    openings: item.numberOfOpenings || selected?.openings || 1,
    postedDate,
    postDate,
    deadline,
    department: item.department || selected?.department || "Engineering",
    internshipType: item.internshipType || selected?.internshipType || "FULL_TIME",
    type: "Internship",
    opportunityType: "INTERNSHIP",
    rawJob: item,
  };
};

export default function OpportunityBrowse({
  type = "internship",
  items = [],
  filters = [],
  navigatePath,
  heroTitle,
  heroSubtitle,
  searchFields = ["title", "company", "location", "workMode"],
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [detailedItem, setDetailedItem] = useState(null);

  const urlId = searchParams.get("id") || searchParams.get("slug");
  const selectedSlug = urlId || location.state?.selectedSlug;

  const filtered = useMemo(() => {
    return (items || []).filter((entry) =>
      matchesSearchFilter(entry, filter, search, searchFields)
    );
  }, [items, search, filter, searchFields]);

  const selected = useMemo(() => {
    return findSelectedEntry(filtered, selectedSlug);
  }, [filtered, selectedSlug]);

  useEffect(() => {
    const targetId = selected?._id || selected?.id || selected?.slug;
    if (targetId && String(searchParams.get("id")) !== String(targetId)) {
      setSearchParams({ id: String(targetId) }, { replace: true });
    }
  }, [selected, searchParams, setSearchParams]);

  useEffect(() => {
    const targetId = selected?.id || selected?._id;
    const isValidId = Boolean(targetId && /^[0-9a-fA-F]{24}$/.test(String(targetId)));

    if (!isValidId) {
      setDetailedItem(null);
      return;
    }

    if (type === "job") {
      getPublicJobById(targetId).then((res) => {
        const j = res.data?.data?.job || res.data?.data?.data || res.data?.data || res.data;
        if (res.success && j && String(j._id || j.id || targetId) === String(targetId)) {
          setDetailedItem(buildDetailedJobItem(j, selected));
        }
      });
    } else if (type === "internship") {
      getPublicInternshipById(targetId).then((res) => {
        const item = res.data?.data?.internship || res.data?.data?.data || res.data?.data || res.data;
        if (res.success && item && String(item._id || item.id || targetId) === String(targetId)) {
          setDetailedItem(buildDetailedInternshipItem(item, selected));
        }
      });
    }
  }, [type, selected]);

  const handleSelect = (selectedId) => {
    const nextSelected = filtered.find(
      (entry) => String(entry.id) === String(selectedId) || String(entry._id) === String(selectedId) || String(entry.slug) === String(selectedId)
    );
    if (!nextSelected) return;
    const targetId = nextSelected._id || nextSelected.id || nextSelected.slug;
    setSearchParams({ id: String(targetId) });
    if (navigatePath) {
      navigate(`${navigatePath}?id=${targetId}`, { replace: true, state: { selectedSlug: targetId } });
    }
  };

  const isDetailedMatching = Boolean(
    detailedItem &&
    (String(detailedItem.id) === String(selected?.id) ||
      String(detailedItem._id) === String(selected?.id))
  );
  const itemToDisplay = isDetailedMatching ? detailedItem : selected;

  return (
    <main className="flex-1 bg-gray-50 w-full">
      <SearchFilter
        type={type}
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        activeFilter={filter}
        onFilterChange={setFilter}
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
      />

      <div className="px-4 md:px-8 mt-4 sm:mt-6 lg:mt-6 relative z-10 pb-4 lg:pb-0 h-[calc(100vh-300px)] sm:h-[calc(100vh-320px)] lg:h-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,437px)_minmax(0,1fr)] gap-4 lg:gap-4 items-stretch lg:h-[464px] min-h-0">
          <InternshipListPanel
            type={type}
            items={filtered}
            selectedId={selected?.id}
            onSelect={handleSelect}
          />
          <OpportunityDetailPanel item={itemToDisplay} type={type} />
        </div>
      </div>
    </main>
  );
}
