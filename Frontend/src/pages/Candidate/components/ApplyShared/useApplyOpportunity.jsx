import { useState, useEffect, useMemo } from "react";
import { useLocation, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";
import { getPublicInternshipById } from "../../../../services/internship/publicInternshipService";
import { getPublicJobById } from "../../../../services/jobs/publicJobService";
import {
  formatLocation,
  formatStipendOrSalary,
  isManagedOpportunity,
} from "../../../../utils/helper/opportunityFormatter";

const extractLogoUrl = (val) => {
  if (!val) return null;
  if (typeof val === "string" && val.trim()) return val.trim();
  if (typeof val === "object") return val?.url || val?.secure_url || val?.src || null;
  return null;
};

const isValidCompany = (c) => Boolean(c && c !== "Hireshala Partner" && c !== "Hireshala");

const extractCompanyName = (item) => {
  return (
    item?.companyId?.organizationName ||
    item?.companyId?.companyName ||
    item?.companyId?.name ||
    item?.companyName ||
    (isValidCompany(item?.company) ? item?.company : null) ||
    item?.companyDetails?.organizationName ||
    item?.companyDetails?.companyName ||
    item?.recruiterId?.organizationName ||
    item?.recruiterId?.companyName ||
    item?.organizationName ||
    "Hireshala"
  );
};

const extractLogo = (item) => {
  const candidates = [
    item?.companyId?.logo,
    item?.companyId?.companyLogo,
    item?.companyId?.logoUrl,
    item?.companyLogo,
    item?.logo,
    item?.companyDetails?.logo,
    item?.recruiterId?.companyLogo,
  ];
  for (const c of candidates) {
    const url = extractLogoUrl(c);
    if (url) return url;
  }
  return "";
};

const normalizeWorkMode = (rawMode) => {
  const upper = String(rawMode || "ONSITE").toUpperCase();
  if (upper === "REMOTE") return "Remote";
  if (upper === "HYBRID") return "Hybrid";
  return "On-Site";
};

const isJobOpportunity = (item) => {
  if (!item) return false;
  const oppType = String(item.opportunityType || item.type || "").toUpperCase();
  if (oppType === "JOB") return true;
  if (oppType === "INTERNSHIP") return false;
  if (item.internshipType || item.internshipDuration || (item.stipend && !item.package)) return false;
  return Boolean(item.package);
};


export const transformOpportunityData = (item, requestedType = "internship") => {
  if (!item) return null;
  const isTargetJob = requestedType === "job";
  const salOrStipend = isTargetJob
    ? formatStipendOrSalary(item.package || item.salary, "")
    : formatStipendOrSalary(item.stipend, "month", item.internshipType || "");

  const loc = formatLocation(item.location);
  const companyName = extractCompanyName(item);
  const logo = extractLogo(item);
  const rawMode = item.workMode || item.mode || "ONSITE";
  const displayMode = normalizeWorkMode(rawMode);

  const isManaged = Boolean(
    item.isManaged ||
    isManagedOpportunity(item) ||
    String(item.postedByType || "").toUpperCase().includes("MANAGED") ||
    String(item.badge || "").toLowerCase().includes("managed") ||
    (typeof window !== "undefined" && window.location.pathname.includes("premium-opportunities"))
  );

  return {
    ...item,
    id: item._id || item.id,
    _id: item._id || item.id,
    title:
      item.title ||
      item.roleTitle ||
      (isTargetJob ? item.jobTitle || "Job Opportunity" : item.internshipTitle || "Internship Opportunity"),
    company: companyName,
    logo,
    companyLogo: logo,
    companyId: item.companyId,
    location: loc,
    salary: salOrStipend,
    package: salOrStipend,
    stipend: salOrStipend,
    duration: item.internshipDuration || item.duration || "3 Months",
    internshipDuration: item.internshipDuration || item.duration || "3 Months",
    experience: item.experience || "0-1 Years",
    openings: item.numberOfOpenings || item.openings || 1,
    mode: displayMode,
    workMode: rawMode,
    postedByType: item.postedByType,
    isManaged,
    badge: isManaged ? "Managed by Hireshala" : "Posted Directly by Company",
    managedBy: isManaged ? "Managed by Hireshala" : "Direct Employer",
    type: isTargetJob ? "Job" : "Internship",
    opportunityType: isTargetJob ? "JOB" : "INTERNSHIP",
    rawJob: item,
  };
};

const getSelectedSlugFromState = (state) => {
  if (!state) return null;
  return (
    state.selectedSlug ||
    state.internshipId ||
    state.jobId ||
    state.internshipData?._id ||
    state.internshipData?.id ||
    state.jobData?._id ||
    state.jobData?.id ||
    null
  );
};

export function useApplyOpportunity({ type = "internship" }) {
  const isJob = type === "job";
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const queryId = searchParams.get("id") || searchParams.get("slug");
  const selectedSlug = id || queryId || getSelectedSlugFromState(location.state);

  const [opportunity, setOpportunity] = useState(() => {
    const s = location.state?.jobData || location.state?.internshipData;
    if (s && String(s._id || s.id || s.slug) === String(selectedSlug || "")) {
      return transformOpportunityData(s, type);
    }
    return null;
  });

  const isValidId = Boolean(selectedSlug && /^[0-9a-fA-F]{24}$/.test(String(selectedSlug)));
  const [isLoading, setIsLoading] = useState(!opportunity && isValidId);

  useEffect(() => {
    if (!isValidId) {
      return;
    }

    const isPremium = location.pathname.includes("premium-opportunities");
    const alternateApplyBase = isJob
      ? isPremium
        ? "/student/premium-opportunities/internship/apply"
        : "/student/opportunities/internship/apply"
      : isPremium
        ? "/student/premium-opportunities/job/apply"
        : "/student/opportunities/job/apply";

    // If state data already matches and is valid
    if (opportunity && String(opportunity._id || opportunity.id) === String(selectedSlug)) {
      const isOppJob = isJobOpportunity(opportunity);
      if (isJob && !isOppJob) {
        navigate(`${alternateApplyBase}/${selectedSlug}`, { replace: true, state: location.state });
        return;
      }
      if (!isJob && isOppJob) {
        navigate(`${alternateApplyBase}/${selectedSlug}`, { replace: true, state: location.state });
        return;
      }
      return;
    }

    let isMounted = true;
    queueMicrotask(() => {
      if (isMounted) {
        setIsLoading(true);
      }
    });

    const primaryFetch = isJob ? getPublicJobById : getPublicInternshipById;
    const fallbackFetch = isJob ? getPublicInternshipById : getPublicJobById;

    primaryFetch(selectedSlug)
      .then((res) => {
        if (!isMounted) return;
        const item =
          res?.data?.data?.job ||
          res?.data?.data?.internship ||
          res?.data?.data?.data ||
          res?.data?.data ||
          res?.data;

        if (res?.success && item && (item._id || item.title)) {
          const isOppJob = isJobOpportunity(item);
          if ((isJob && !isOppJob) || (!isJob && isOppJob)) {
            navigate(`${alternateApplyBase}/${selectedSlug}`, { replace: true });
          } else {
            setOpportunity(transformOpportunityData(item, type));
          }
        } else {
          fallbackFetch(selectedSlug)
            .then((fbRes) => {
              if (!isMounted) return;
              const fbItem =
                fbRes?.data?.data?.job ||
                fbRes?.data?.data?.internship ||
                fbRes?.data?.data?.data ||
                fbRes?.data?.data ||
                fbRes?.data;
              if (fbRes?.success && fbItem && (fbItem._id || fbItem.title)) {
                navigate(`${alternateApplyBase}/${selectedSlug}`, { replace: true });
              }
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        if (!isMounted) return;
        fallbackFetch(selectedSlug)
          .then((fbRes) => {
            if (!isMounted) return;
            const fbItem =
              fbRes?.data?.data?.job ||
              fbRes?.data?.data?.internship ||
              fbRes?.data?.data?.data ||
              fbRes?.data?.data ||
              fbRes?.data;
            if (fbRes?.success && fbItem && (fbItem._id || fbItem.title)) {
              navigate(`${alternateApplyBase}/${selectedSlug}`, { replace: true });
            }
          })
          .catch(() => {});
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [selectedSlug, isValidId, isJob, navigate, location.state, location.pathname, opportunity, type]);

  const metrics = useMemo(() => {
    if (!opportunity) return [];
    if (isJob) {
      return [
        { icon: Calendar, label: "EXPERIENCE", value: opportunity.experience || "0-1 Years" },
        { icon: MapPin, label: "LOCATION", value: opportunity.location || "India" },
        { icon: Banknote, label: "PACKAGE", value: opportunity.salary || opportunity.package || "Not Disclosed" },
        { icon: Building2, label: "OPENINGS", value: opportunity.openings || opportunity.numberOfOpenings || 1 },
      ];
    }
    return [
      { icon: Calendar, label: "DURATION", value: opportunity.duration || opportunity.internshipDuration || "3 Months" },
      { icon: MapPin, label: "LOCATION", value: opportunity.location || "India" },
      { icon: Banknote, label: "STIPEND", value: opportunity.stipend || opportunity.salary || "Not Disclosed" },
      { icon: Building2, label: "OPENINGS", value: opportunity.openings || opportunity.numberOfOpenings || 1 },
    ];
  }, [opportunity, isJob]);

  const isManaged = Boolean(
    opportunity && (
      isManagedOpportunity(opportunity) ||
      location.pathname.includes("premium-opportunities")
    )
  );

  const fallbackListPath = isJob
    ? "/student/opportunities/job"
    : "/student/opportunities/internship";

  const returnPath = isManaged
    ? (selectedSlug
        ? `/student/premium-opportunities/${isJob ? "job" : "internship"}/${selectedSlug}`
        : "/student/premium-opportunities")
    : (selectedSlug
        ? `/student/opportunities/${isJob ? "job" : "internship"}/${selectedSlug}`
        : fallbackListPath);

  const NotFoundView = () => (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F6FB] px-4 text-center">
      <h2 className="text-xl font-bold text-slate-800">
        {isJob ? "Job Opportunity Not Found" : "Internship Opportunity Not Found"}
      </h2>
      <p className="mt-2 text-sm text-slate-500 max-w-md">
        {isJob
          ? "The job you are looking for does not exist or may have been closed by the recruiter."
          : "The internship you are looking for does not exist or may have been closed by the recruiter."}
      </p>
      <button
        onClick={() => navigate(fallbackListPath)}
        className="mt-6 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-700 transition cursor-pointer"
      >
        {isJob ? "Explore Other Jobs" : "Explore Other Internships"}
      </button>
    </div>
  );

  return {
    opportunity,
    isLoading,
    metrics,
    isManaged,
    returnPath,
    selectedSlug,
    NotFoundView,
  };
}

export default useApplyOpportunity;
