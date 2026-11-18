import { useLocation, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ApplyOpportunityPage from "../../components/ApplyShared/ApplyOpportunityPage";
import SharedJobInfoCard from "../../components/ApplyShared/JobInfoCard";
import { getPublicJobById } from "../../../../services/jobs/publicJobService";
import { getPublicInternshipById } from "../../../../services/internship/publicInternshipService";
import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";
import {
  formatLocation,
  formatStipendOrSalary,
  isManagedOpportunity,
} from "../../../../utils/helper/opportunityFormatter";
import Loader from "../../../../components/Common_ui/Loader/Loader";

const extractUrl = (val) => {
  if (!val) return null;
  if (typeof val === "string" && val.trim()) return val.trim();
  if (typeof val === "object") return val.url || val.secure_url || val.src || null;
  return null;
};

const transformJobData = (j) => {
  const sal = formatStipendOrSalary(j.package, "");
  const loc = formatLocation(j.location);
  const companyName =
    j.companyId?.organizationName ||
    j.companyId?.companyName ||
    j.companyId?.name ||
    j.companyName ||
    (j.company !== "Hireshala Partner" && j.company !== "Hireshala" ? j.company : null) ||
    j.companyDetails?.organizationName ||
    j.companyDetails?.companyName ||
    j.recruiterId?.organizationName ||
    j.recruiterId?.companyName ||
    j.organizationName ||
    "Hireshala";
  const logo =
    extractUrl(j.companyId?.logo) ||
    extractUrl(j.companyId?.companyLogo) ||
    extractUrl(j.companyId?.logoUrl) ||
    extractUrl(j.companyLogo) ||
    extractUrl(j.logo) ||
    extractUrl(j.companyDetails?.logo) ||
    extractUrl(j.recruiterId?.companyLogo) ||
    "";

  const rawMode = j.workMode || j.mode || "ONSITE";
  let displayMode = "On-Site";
  const upperMode = String(rawMode).toUpperCase();
  if (upperMode === "REMOTE") displayMode = "Remote";
  else if (upperMode === "HYBRID") displayMode = "Hybrid";
  else if (upperMode === "ONSITE" || upperMode === "WORK_FROM_OFFICE" || upperMode.includes("OFFICE") || upperMode.includes("SITE")) displayMode = "On-Site";

  const isManaged = Boolean(
    j?.isManaged ||
    String(j?.postedByType || "").toUpperCase().includes("MANAGED") ||
    String(j?.badge || "").toLowerCase().includes("managed") ||
    (typeof window !== "undefined" && window.location.pathname.includes("premium-opportunities"))
  );

  return {
    ...j,
    id: j._id || j.id,
    _id: j._id || j.id,
    title: j.title || j.roleTitle || j.jobTitle || "Job Opportunity",
    company: companyName,
    logo,
    companyLogo: logo,
    companyId: j.companyId,
    location: loc,
    salary: sal,
    package: sal,
    experience: j.experience || "0-1 Years",
    openings: j.numberOfOpenings || j.openings || 1,
    mode: displayMode,
    workMode: rawMode,
    postedByType: j.postedByType,
    isManaged,
    badge: isManaged ? "Managed by Hireshala" : "Posted Directly by Company",
    managedBy: isManaged ? "Managed by Hireshala" : "Direct Employer",
    type: "Job",
    opportunityType: "JOB",
    rawJob: j,
  };
};

const getSelectedSlug = (state) => {
  if (!state) return null;
  return state.selectedSlug || state.jobId || state.jobData?._id || state.jobData?.id || null;
};

const checkIsInternship = (item) => {
  if (!item) return false;
  const oppType = String(item.opportunityType || item.type || "").toUpperCase();
  if (oppType === "INTERNSHIP") return true;
  if (oppType === "JOB") return false;
  if (item.internshipType || item.internshipDuration || (item.stipend && !item.package)) return true;
  return false;
};

const ApplyJobs = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const queryId = searchParams.get("id") || searchParams.get("slug");
  const selectedSlug = id || queryId || getSelectedSlug(location.state);

  const [activeJob, setActiveJob] = useState(() => {
    const s = location.state?.jobData || location.state?.internshipData;
    if (s && String(s._id || s.id || s.slug) === String(selectedSlug || "")) {
      return transformJobData(s);
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(!activeJob && Boolean(selectedSlug));

  useEffect(() => {
    const isValidId = Boolean(selectedSlug && /^[0-9a-fA-F]{24}$/.test(String(selectedSlug)));
    if (!isValidId) {
      setIsLoading(false);
      return;
    }

    const isPremium = location.pathname.includes("premium-opportunities");
    const internshipApplyBase = isPremium
      ? "/student/premium-opportunities/internship/apply"
      : "/student/opportunities/internship/apply";

    // Check if state data already matches and is valid
    if (activeJob && String(activeJob._id || activeJob.id) === String(selectedSlug)) {
      if (checkIsInternship(activeJob)) {
        navigate(`${internshipApplyBase}/${selectedSlug}`, { replace: true, state: location.state });
        return;
      }
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);

    getPublicJobById(selectedSlug)
      .then((res) => {
        if (!isMounted) return;
        const j =
          res?.data?.data?.job ||
          res?.data?.data?.data ||
          res?.data?.data ||
          res?.data;
        if (res?.success && j && (j._id || j.title)) {
          if (checkIsInternship(j)) {
            navigate(`${internshipApplyBase}/${selectedSlug}`, { replace: true });
          } else {
            setActiveJob(transformJobData(j));
          }
        } else {
          // If not job, check if it's an internship
          getPublicInternshipById(selectedSlug)
            .then((internRes) => {
              if (!isMounted) return;
              const item =
                internRes?.data?.data?.internship ||
                internRes?.data?.data?.data ||
                internRes?.data?.data ||
                internRes?.data;
              if (internRes?.success && item && (item._id || item.title)) {
                navigate(`${internshipApplyBase}/${selectedSlug}`, { replace: true });
              }
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        if (!isMounted) return;
        getPublicInternshipById(selectedSlug)
          .then((internRes) => {
            if (!isMounted) return;
            const item =
              internRes?.data?.data?.internship ||
              internRes?.data?.data?.data ||
              internRes?.data?.data ||
              internRes?.data;
            if (internRes?.success && item && (item._id || item.title)) {
              navigate(`${internshipApplyBase}/${selectedSlug}`, { replace: true });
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

  if (isLoading && !activeJob) {
    return (
      <div className="p-3 sm:p-6 lg:p-8 flex justify-center items-center w-full bg-[#F4F6FB] min-h-screen">
        <Loader />
      </div>
    );
  }

  if (!activeJob) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F6FB] px-4 text-center">
        <h2 className="text-xl font-bold text-slate-800">Job Opportunity Not Found</h2>
        <p className="mt-2 text-sm text-slate-500 max-w-md">
          The job you are looking for does not exist or may have been closed by the recruiter.
        </p>
        <button
          onClick={() => navigate("/student/opportunities/job")}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-700 transition"
        >
          Explore Other Jobs
        </button>
      </div>
    );
  }

  const targetData = activeJob;

  const metrics = [
    { icon: Calendar, label: "EXPERIENCE", value: targetData.experience || "0-1 Years" },
    { icon: MapPin, label: "LOCATION", value: targetData.location || "India" },
    { icon: Banknote, label: "PACKAGE", value: targetData.salary || targetData.package || "Not Disclosed" },
    { icon: Building2, label: "OPENINGS", value: targetData.openings || targetData.numberOfOpenings || 1 },
  ];

  const isManaged =
    isManagedOpportunity(targetData) ||
    location.pathname.includes("premium-opportunities");

  const returnPath = isManaged
    ? (selectedSlug ? `/student/premium-opportunities/job/${selectedSlug}` : "/student/premium-opportunities")
    : (selectedSlug ? `/student/opportunities/job/${selectedSlug}` : "/student/opportunities/job");

  return (
    <ApplyOpportunityPage
      headerTitle={isManaged ? "Premium Opportunities" : "Job Openings"}
      infoCard={<SharedJobInfoCard data={targetData} metrics={metrics} />}
      data={targetData}
      type="Job"
      cancelPath={returnPath}
      continuePath={returnPath}
      continueButtonText={isManaged ? "Continue Browsing Premium Opportunities" : "Continue Browsing Jobs"}
    />
  );
};

export default ApplyJobs;
