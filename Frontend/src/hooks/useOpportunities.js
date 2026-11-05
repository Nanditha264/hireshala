import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { getPublicJobs } from "../services/jobs/publicJobService";
import { formatStipendOrSalary, isDeadlineExpired, getOpportunityDeadline, isManagedOpportunity } from "../utils/helper/opportunityFormatter";
export { isManagedOpportunity };

function isPublishedStatus(j) {
  if (!j) return false;
  const s = String(j?.status || j?.rawJob?.status || "").toUpperCase();
  const isStatusPublished = !s || s === "PUBLISHED" || s === "ACCEPTED" || s === "ACTIVE" || s === "OPEN";
  if (!isStatusPublished) return false;

  const rawDeadline = getOpportunityDeadline(j);

  if (isDeadlineExpired(rawDeadline)) return false;

  return true;
}

function formatOpportunityWorkMode(workMode) {
  if (workMode === "REMOTE") return "Remote";
  if (workMode === "HYBRID") return "Hybrid";
  if (workMode === "WORK_FROM_OFFICE" || workMode === "ONSITE") return "On-site";
  return workMode || "";
}

function formatOpportunitySalary(j, isInternship) {
  if (isInternship) {
    return formatStipendOrSalary(j?.stipend, "month", j?.internshipType);
  }
  return formatStipendOrSalary(j?.package, "", j?.internshipType);
}

function resolveListField(fieldVal, defaultList) {
  if (Array.isArray(fieldVal) && fieldVal.length > 0) return fieldVal;
  if (typeof fieldVal === "string" && fieldVal.trim()) return [fieldVal.trim()];
  return defaultList;
}

function resolveArrayField(val, defaultVal) {
  if (Array.isArray(val) && val.length > 0) return val;
  return defaultVal;
}

function parseCustomDateString(str) {
  const trimmed = str.trim();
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
  return null;
}

function formatItemDate(dateVal, fallbackVal) {
  if (!dateVal) return fallbackVal;
  if (typeof dateVal === "string") {
    if (!dateVal.trim() || dateVal === "Recently" || dateVal === "N/A") return fallbackVal;
    const parsed = parseCustomDateString(dateVal);
    if (parsed) return parsed;
  }
  const d = new Date(dateVal);
  if (!Number.isNaN(d.getTime())) {
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }
  return fallbackVal;
}

function formatLocationString(location) {
  if (!location) return "";
  let rawStr = "";
  if (typeof location === "string") {
    rawStr = location;
  } else {
    const city = location.city || "";
    const state = location.state ? `, ${location.state}` : "";
    rawStr = `${city}${state}`;
  }
  const cleaned = rawStr.replace(/^location:\s*/i, "").trim();
  if (!cleaned) return "";
  const parts = cleaned.split(",").map((p) => p.trim()).filter(Boolean);
  const unique = parts.filter(
    (p, index) => parts.findIndex((x) => x.toLowerCase() === p.toLowerCase()) === index
  );
  return unique.join(", ");
}

function resolveBenefits(perks, employeeBenefits) {
  if (Array.isArray(perks) && perks.length > 0) return perks;
  if (Array.isArray(employeeBenefits) && employeeBenefits.length > 0) return employeeBenefits;
  return [];
}

function resolveDisplayType(isInternship, employmentType) {
  if (isInternship) return "Internship";
  if (employmentType === "FULL_TIME") return "Full-Time";
  return employmentType || "";
}

function extractRawJobs(data) {
  if (!data) return [];
  if (Array.isArray(data.jobs)) return data.jobs;
  if (Array.isArray(data.internships)) return data.internships;
  if (!data.data) return [];
  if (Array.isArray(data.data.jobs)) return data.data.jobs;
  if (Array.isArray(data.data.internships)) return data.data.internships;
  if (Array.isArray(data.data)) return data.data;
  return [];
}

function checkIsInternship(j, fetchFn) {
  if (fetchFn?.name === "getPublicInternships") return true;
  if (j.stipend || j.internshipDuration || j.internshipType) return true;
  return false;
}

function resolveCompanyLogo(j) {
  const candidates = [
    j.companyId?.logo,
    j.companyId?.companyLogo,
    j.companyId?.logoUrl,
    j.companyLogo,
    j.logo,
    j.logoUrl,
    j.companyDetails?.logo,
    j.companyDetails?.companyLogo,
    j.recruiterId?.companyLogo,
    j.recruiterId?.logo,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) return c.trim();
    if (c && typeof c === "object") {
      const url = c.url || c.secure_url || c.src;
      if (typeof url === "string" && url.trim()) return url.trim();
    }
  }
  return null;
}

function resolveCompanyDetails(j) {
  const company =
    j.companyId?.companyName ||
    j.companyId?.organizationName ||
    j.companyId?.name ||
    j.companyName ||
    (j.company !== "Hireshala Partner" ? j.company : null) ||
    j.companyDetails?.companyName ||
    j.recruiterId?.companyName ||
    j.organizationName ||
    "";
  const isManaged =
    String(j.postedByType || "").toUpperCase() === "MANAGED_BY_HIRESHALA" ||
    j.badge === "Managed by Hireshala" ||
    j.badge === "MANAGED" ||
    j.isManaged === true ||
    j.postedBy === "Hireshala";
  const badge = isManaged ? "Managed by Hireshala" : (j.postedByType ? "Posted Directly by Company" : "");
  return { company, isManaged, badge };
}

function resolveLists(j) {
  const skls = resolveArrayField(j.skills, []);
  const resp = resolveListField(j.rolesAndResponsibilities || j.roleResponsibilities, []);
  const reqs = resolveListField(j.requirements, []);
  const pref = resolveListField(j.preferredQualification || j.preferredQualifications, []);
  const elig = resolveListField(j.eligibility, []);
  const bnft = resolveBenefits(j.perks, j.employeeBenefits);
  const gns = resolveArrayField(j.gains, []);
  return { skls, resp, reqs, pref, elig, bnft, gns };
}

function resolveAboutRole(j) {
  if (j.aboutRole) return j.aboutRole;
  if (j.aboutTheRole) return j.aboutTheRole;
  return "";
}

function resolveDatesAndTerms(j, isInternship) {
  const rawPostDate = j.createdAt || j.publishedAt || j.datePosted || j.postedDate || j.postDate || j.created_at;
  const rawDeadline = j.applicationDeadline || j.applicationEndDate || j.deadline;
  const postedDate = formatItemDate(rawPostDate, "");
  const postDate = postedDate;
  const deadline = formatItemDate(rawDeadline, "");

  let duration;
  let experience;
  if (isInternship) {
    duration = j.internshipDuration || j.duration || "";
  } else {
    experience = j.experience || "";
  }

  return { postedDate, postDate, deadline, duration, experience };
}

function formatRawOpportunity(j, fetchFn) {
  const isInternship = checkIsInternship(j, fetchFn);
  const wm = formatOpportunityWorkMode(j.workMode);
  const sal = formatOpportunitySalary(j, isInternship);
  const loc = formatLocationString(j.location);
  const { company, isManaged, badge } = resolveCompanyDetails(j);
  const { skls, resp, reqs, pref, elig, bnft, gns } = resolveLists(j);
  const roleAbout = resolveAboutRole(j);
  const displayType = resolveDisplayType(isInternship, j.employmentType);
  const { postedDate, postDate, deadline, duration, experience } = resolveDatesAndTerms(j, isInternship);

  const additionalPerks = j.additionalPerks || j.additionalEmployeeBenefits || "";
  const openings = j.numberOfOpenings || "";

  const companyLogo = resolveCompanyLogo(j);

  return {
    id: j._id,
    _id: j._id,
    slug: j._id,
    title: j.title,
    company,
    companyId: j.companyId,
    logo: companyLogo,
    companyLogo,
    location: loc,
    workMode: wm,
    salary: sal,
    package: isInternship ? undefined : sal,
    stipend: isInternship ? sal : undefined,
    compensation: sal,
    duration,
    experience,
    type: displayType,
    opportunityType: isInternship ? "INTERNSHIP" : "JOB",
    badge,
    isManaged,
    tags: skls,
    skills: skls,
    aboutTheRole: roleAbout,
    about: roleAbout,
    description: roleAbout,
    roleResponsibilities: resp,
    responsibilities: resp,
    requirements: reqs,
    preferredQualifications: pref,
    preferred: pref,
    eligibility: elig,
    employeeBenefits: bnft,
    benefits: bnft,
    perks: bnft,
    gains: gns,
    additionalEmployeeBenefits: additionalPerks,
    additionalCompensation: j.additionalCompensation || "",
    additionalInfo: j.additionalInfo || "",
    hiringHighlights: j.hiringHighlights || [],
    numberOfOpenings: openings,
    openings,
    postedDate,
    postDate,
    deadline,
    rawJob: j,
  };
}



function isWorkModeOnsite(itemMode) {
  return itemMode === "onsite" || itemMode === "work from office" || itemMode === "on-site";
}

function matchesWorkMode(item, workMode) {
  if (workMode === "All") return true;
  if (workMode === "Premium Opportunities" || workMode === "MANAGED") {
    return isManagedOpportunity(item);
  }
  const itemMode = (item.workMode || "").toLowerCase();
  const filterMode = workMode.toLowerCase();
  if (filterMode === "onsite") {
    return isWorkModeOnsite(itemMode);
  }
  return itemMode === filterMode;
}

function isNormalizedOnsite(mode) {
  return mode === "work from office" || mode === "on-site";
}

function matchesSearchQuery(item, query) {
  if (!query) return true;
  const q = query.toLowerCase().trim();
  const itemMode = (item.workMode || "").toLowerCase();
  const normalizedMode = isNormalizedOnsite(itemMode) ? "onsite" : itemMode;

  const searchableFields = [
    item.title,
    item.company,
    item.location,
    normalizedMode,
    itemMode,
  ];

  return searchableFields.some((field) => (field || "").toLowerCase().includes(q));
}

export function useOpportunities({ fetchFn = getPublicJobs, excludeManaged = false }) {
  const [apiJobs, setApiJobs] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [searchVal, setSearchVal] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [workMode, setWorkMode] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const timeoutRef = useRef(null);

  useEffect(() => {
    let isActive = true;

    const loadOpportunities = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchFn({ page: 1, limit: 50 });

        if (!response?.success) {
          throw new Error(response?.error?.message || response?.message || "Unable to load opportunities.");
        }

        const rawItems = extractRawJobs(response.data);
        if (!Array.isArray(rawItems)) {
          throw new Error("The server returned an unexpected opportunities response.");
        }

        const publishedItems = rawItems
          .filter(isPublishedStatus)
          .map((item) => formatRawOpportunity(item, fetchFn));

        if (isActive) setApiJobs(publishedItems);
      } catch (requestError) {
        if (isActive) {
          setError(requestError);
          setApiJobs([]);
          console.error("Failed to load opportunities:", requestError);
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    loadOpportunities();

    return () => {
      isActive = false;
    };
  }, [fetchFn, reloadKey]);

  const retry = useCallback(() => {
    setReloadKey((current) => current + 1);
  }, []);

  const activeData = useMemo(() => {
    const list = apiJobs !== null ? apiJobs : [];
    return list.filter(isPublishedStatus);
  }, [apiJobs]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchVal]);

  const filteredOpportunities = useMemo(() => {
    return activeData.filter((item) => {
      if (excludeManaged && isManagedOpportunity(item)) {
        return false;
      }
      return matchesWorkMode(item, workMode) && matchesSearchQuery(item, debouncedSearch);
    });
  }, [debouncedSearch, workMode, activeData, excludeManaged]);

  const visibleOpportunities = useMemo(() => {
    return filteredOpportunities.slice(0, visibleCount);
  }, [filteredOpportunities, visibleCount]);

  const hasMore = visibleCount < filteredOpportunities.length;

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return;

    setIsLoadingMore(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setVisibleCount((prev) => prev + 8);
      setIsLoadingMore(false);
    }, 600);
  }, [hasMore, isLoadingMore]);

  const handleSearchChange = useCallback((e) => {
    const val = e.target.value;
    setSearchVal(val);
    setVisibleCount(8);
    setIsLoadingMore(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  const handleWorkModeChange = useCallback((mode) => {
    setWorkMode(mode);
    setVisibleCount(8);
    setIsLoadingMore(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  return {
    searchVal,
    debouncedSearch,
    isLoading,
    error,
    retry,
    workMode,
    visibleOpportunities,
    allOpportunities: activeData,
    filteredCount: filteredOpportunities.length,
    hasMore,
    isLoadingMore,
    loadMore,
    handleSearchChange,
    handleWorkModeChange,
  };
}