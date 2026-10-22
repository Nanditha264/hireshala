import { useLocation, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ApplyOpportunityPage from "../../components/ApplyShared/ApplyOpportunityPage";
import SharedJobInfoCard from "../../components/ApplyShared/JobInfoCard";
import fallbackJobData from "./jobData";
import { getPublicJobById } from "../../../../services/jobs/publicJobService";
import { getPublicInternshipById } from "../../../../services/internship/publicInternshipService";
import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";
import {
  formatLocation,
  formatStipendOrSalary,
} from "../../../../utils/helper/opportunityFormatter";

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

  return {
    id: j._id,
    _id: j._id,
    title: j.title,
    company: companyName,
    logo,
    companyLogo: logo,
    companyId: j.companyId,
    location: loc,
    salary: sal,
    package: sal,
    experience: j.experience || "0-1 Years",
    openings: j.numberOfOpenings || 1,
    mode: displayMode,
    workMode: rawMode,
    postedByType: j.postedByType,
    managedBy: j.postedByType === "MANAGED_BY_Hireshala" ? "Managed by Hireshala" : "Direct Employer",
    type: "Job",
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
  if (item.internshipType) return true;
  return !item.package && !item.experience && Boolean(item.stipend);
};

const ApplyJobs = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [activeJob, setActiveJob] = useState(location.state?.jobData || null);

  const queryId = searchParams.get("id") || searchParams.get("slug");
  const selectedSlug = id || queryId || getSelectedSlug(location.state);

  useEffect(() => {
    const isValidId = Boolean(selectedSlug && /^[0-9a-fA-F]{24}$/.test(String(selectedSlug)));
    if (!isValidId) return;

    // Check if state data is actually an internship
    if (activeJob) {
      if (checkIsInternship(activeJob)) {
        navigate(`/student/opportunities/internship/apply/${selectedSlug}`, { replace: true, state: location.state });
        return;
      }
      return;
    }

    let isMounted = true;
    getPublicJobById(selectedSlug)
      .then((res) => {
        if (!isMounted) return;
        const j =
          res?.data?.data?.job ||
          res?.data?.data?.data ||
          res?.data?.data ||
          res?.data;
        if (res?.success && j) {
          if (checkIsInternship(j)) {
            navigate(`/student/opportunities/internship/apply/${selectedSlug}`, { replace: true });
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
              if (internRes?.success && item) {
                navigate(`/student/opportunities/internship/apply/${selectedSlug}`, { replace: true });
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
            if (internRes?.success && item) {
              navigate(`/student/opportunities/internship/apply/${selectedSlug}`, { replace: true });
            }
          })
          .catch(() => {});
      });

    return () => {
      isMounted = false;
    };
  }, [selectedSlug, activeJob, navigate, location.state]);

  const targetData = activeJob || fallbackJobData;

  const metrics = [
    { icon: Calendar, label: "EXPERIENCE", value: targetData.experience || "0-1 Years" },
    { icon: MapPin, label: "LOCATION", value: targetData.location || "India" },
    { icon: Banknote, label: "PACKAGE", value: targetData.salary || targetData.package || "Not Disclosed" },
    { icon: Building2, label: "OPENINGS", value: targetData.openings || targetData.numberOfOpenings || 1 },
  ];

  const returnPath = selectedSlug
    ? `/student/opportunities/job/${selectedSlug}`
    : "/student/opportunities/job";

  return (
    <ApplyOpportunityPage
      headerTitle="Job Openings"
      infoCard={<SharedJobInfoCard data={targetData} metrics={metrics} />}
      data={targetData}
      type="Job"
      cancelPath={returnPath}
      continuePath={returnPath}
      continueButtonText="Continue Browsing Jobs"
    />
  );
};

export default ApplyJobs;
