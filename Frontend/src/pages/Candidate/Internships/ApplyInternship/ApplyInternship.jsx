import { useLocation, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";
import ApplyOpportunityPage from "../../components/ApplyShared/ApplyOpportunityPage";
import SharedJobInfoCard from "../../components/ApplyShared/JobInfoCard";
import { getPublicInternshipById } from "../../../../services/internship/publicInternshipService";
import { getPublicJobById } from "../../../../services/jobs/publicJobService";
import { formatLocation, formatStipendOrSalary, isManagedOpportunity } from "../../../../utils/helper/opportunityFormatter";
import Loader from "../../../../components/Common_ui/Loader/Loader";

const formatStipendString = (stipend, internshipType = "") => {
  return formatStipendOrSalary(stipend, "month", internshipType);
};

const extractLogoUrl = (val) => {
  if (!val) return null;
  if (typeof val === "string" && val.trim()) return val.trim();
  return val?.url || val?.secure_url || val?.src || null;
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

const extractInternshipLogo = (item) => {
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

const checkIsJob = (item) => {
  if (!item) return false;
  const oppType = String(item.opportunityType || item.type || "").toUpperCase();
  if (oppType === "JOB") return true;
  if (oppType === "INTERNSHIP") return false;
  if (item.internshipType || item.internshipDuration || (item.stipend && !item.package)) return false;
  return Boolean(item.package);
};

const transformInternshipData = (item) => {
  const stipendStr = formatStipendString(item?.stipend);
  const loc = formatLocation(item?.location);
  const companyName = extractCompanyName(item);
  const logo = extractInternshipLogo(item);
  const rawMode = item?.workMode || item?.mode || "ONSITE";

  let displayMode = "On-Site";
  const upperMode = String(rawMode).toUpperCase();
  if (upperMode === "REMOTE") displayMode = "Remote";
  else if (upperMode === "HYBRID") displayMode = "Hybrid";
  else if (upperMode === "ONSITE" || upperMode === "WORK_FROM_OFFICE" || upperMode.includes("OFFICE") || upperMode.includes("SITE")) displayMode = "On-Site";

  const isManaged = Boolean(
    item?.isManaged ||
    String(item?.postedByType || "").toUpperCase().includes("MANAGED") ||
    String(item?.badge || "").toLowerCase().includes("managed") ||
    (typeof window !== "undefined" && window.location.pathname.includes("premium-opportunities"))
  );

  return {
    ...item,
    id: item?._id || item?.id,
    _id: item?._id || item?.id,
    title: item?.title || item?.roleTitle || item?.internshipTitle || "Internship Opportunity",
    company: companyName,
    logo,
    companyLogo: logo,
    companyId: item?.companyId,
    location: loc,
    stipend: stipendStr,
    salary: stipendStr,
    duration: item?.internshipDuration || item?.duration || "3 Months",
    internshipDuration: item?.internshipDuration || item?.duration || "3 Months",
    openings: item?.numberOfOpenings || item?.openings || 1,
    mode: displayMode,
    workMode: rawMode,
    postedByType: item?.postedByType,
    isManaged,
    badge: isManaged ? "Managed by Hireshala" : "Posted Directly by Company",
    managedBy: isManaged ? "Managed by Hireshala" : "Direct Employer",
    type: "Internship",
    opportunityType: "INTERNSHIP",
    rawJob: item,
  };
};

const getSelectedSlug = (state) => {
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

const ApplyInternship = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const queryId = searchParams.get("id") || searchParams.get("slug");
  const selectedSlug = id || queryId || getSelectedSlug(location.state);

  const [activeInternship, setActiveInternship] = useState(() => {
    const s = location.state?.internshipData || location.state?.jobData;
    if (s && String(s._id || s.id || s.slug) === String(selectedSlug || "")) {
      return transformInternshipData(s);
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(!activeInternship && Boolean(selectedSlug));

  useEffect(() => {
    const isValidId = Boolean(selectedSlug && /^[0-9a-fA-F]{24}$/.test(String(selectedSlug)));
    if (!isValidId) {
      setIsLoading(false);
      return;
    }

    const isPremium = location.pathname.includes("premium-opportunities");
    const jobApplyBase = isPremium
      ? "/student/premium-opportunities/job/apply"
      : "/student/opportunities/job/apply";

    // If state data already matches and is valid
    if (activeInternship && String(activeInternship._id || activeInternship.id) === String(selectedSlug)) {
      if (checkIsJob(activeInternship)) {
        navigate(`${jobApplyBase}/${selectedSlug}`, { replace: true, state: location.state });
        return;
      }
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);

    getPublicInternshipById(selectedSlug)
      .then((res) => {
        if (!isMounted) return;
        const item =
          res?.data?.data?.internship ||
          res?.data?.data?.data ||
          res?.data?.data ||
          res?.data;
        if (res?.success && item && (item._id || item.title)) {
          if (checkIsJob(item)) {
            navigate(`${jobApplyBase}/${selectedSlug}`, { replace: true });
          } else {
            setActiveInternship(transformInternshipData(item));
          }
        } else {
          // If not internship, check if it's a job
          getPublicJobById(selectedSlug)
            .then((jobRes) => {
              if (!isMounted) return;
              const j =
                jobRes?.data?.data?.job ||
                jobRes?.data?.data?.data ||
                jobRes?.data?.data ||
                jobRes?.data;
              if (jobRes?.success && j && (j._id || j.title)) {
                navigate(`${jobApplyBase}/${selectedSlug}`, { replace: true });
              }
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        if (!isMounted) return;
        getPublicJobById(selectedSlug)
          .then((jobRes) => {
            if (!isMounted) return;
            const j =
              jobRes?.data?.data?.job ||
              jobRes?.data?.data?.data ||
              jobRes?.data?.data ||
              jobRes?.data;
            if (jobRes?.success && j && (j._id || j.title)) {
              navigate(`${jobApplyBase}/${selectedSlug}`, { replace: true });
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
  }, [selectedSlug, navigate, location.state, location.pathname]);

  if (isLoading && !activeInternship) {
    return (
      <div className="p-3 sm:p-6 lg:p-8 flex justify-center items-center w-full bg-[#F4F6FB] min-h-screen">
        <Loader />
      </div>
    );
  }

  if (!activeInternship) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F6FB] px-4 text-center">
        <h2 className="text-xl font-bold text-slate-800">Internship Opportunity Not Found</h2>
        <p className="mt-2 text-sm text-slate-500 max-w-md">
          The internship you are looking for does not exist or may have been closed by the recruiter.
        </p>
        <button
          onClick={() => navigate("/student/opportunities/internship")}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-700 transition"
        >
          Explore Other Internships
        </button>
      </div>
    );
  }

  const targetData = activeInternship;

  const metrics = [
    { icon: Calendar, label: "DURATION", value: targetData.duration || targetData.internshipDuration || "3 Months" },
    { icon: MapPin, label: "LOCATION", value: targetData.location || "India" },
    { icon: Banknote, label: "STIPEND", value: targetData.stipend || targetData.salary || "Not Disclosed" },
    { icon: Building2, label: "OPENINGS", value: targetData.openings || targetData.numberOfOpenings || 1 },
  ];

  const isManaged =
    isManagedOpportunity(targetData) ||
    location.pathname.includes("premium-opportunities");

  const returnPath = isManaged
    ? (selectedSlug ? `/student/premium-opportunities/internship/${selectedSlug}` : "/student/premium-opportunities")
    : (selectedSlug ? `/student/opportunities/internship/${selectedSlug}` : "/student/opportunities/internship");

  return (
    <ApplyOpportunityPage
      headerTitle={isManaged ? "Premium Opportunities" : "Internships"}
      infoCard={<SharedJobInfoCard data={targetData} metrics={metrics} />}
      data={targetData}
      type="Internship"
      cancelPath={returnPath}
      continuePath={returnPath}
      continueButtonText={isManaged ? "Continue Browsing Premium Opportunities" : "Continue Browsing Internships"}
    />
  );
};

export default ApplyInternship;