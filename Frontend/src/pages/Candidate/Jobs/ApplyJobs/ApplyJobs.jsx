import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import ApplyOpportunityPage from "../../components/ApplyShared/ApplyOpportunityPage";
import SharedJobInfoCard from "../../components/ApplyShared/JobInfoCard";
import fallbackJobData from "./jobData";
import { getPublicJobById } from "../../../../services/jobs/publicJobService";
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
    (j.company !== "HireShala Partner" && j.company !== "HireShala" ? j.company : null) ||
    j.companyDetails?.organizationName ||
    j.companyDetails?.companyName ||
    j.recruiterId?.organizationName ||
    j.recruiterId?.companyName ||
    j.organizationName ||
    "HireShala";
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
    managedBy: j.postedByType === "MANAGED_BY_HIRESHALA" ? "Managed by HireShala" : "Direct Employer",
    type: "Job",
    rawJob: j,
  };
};

const getSelectedSlug = (state) => {
  if (!state) return null;
  return state.selectedSlug || state.jobId || state.jobData?._id || state.jobData?.id || null;
};

const ApplyJobs = () => {
  const location = useLocation();
  const [activeJob, setActiveJob] = useState(location.state?.jobData || null);
  const selectedSlug = getSelectedSlug(location.state);

  useEffect(() => {
    const isValidId = Boolean(selectedSlug && /^[0-9a-fA-F]{24}$/.test(String(selectedSlug)));
    if (activeJob || !isValidId) return;

    let isMounted = true;
    getPublicJobById(selectedSlug).then((res) => {
      if (!isMounted) return;
      const j = res.data?.data || res.data;
      if (res.success && j) {
        setActiveJob(transformJobData(j));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [selectedSlug, activeJob]);

  const targetData = activeJob || fallbackJobData;

  const metrics = [
    { icon: Calendar, label: "EXPERIENCE", value: targetData.experience || "0-1 Years" },
    { icon: MapPin, label: "LOCATION", value: targetData.location || "India" },
    { icon: Banknote, label: "PACKAGE", value: targetData.salary || targetData.package || "Not Disclosed" },
    { icon: Building2, label: "OPENINGS", value: targetData.openings || targetData.numberOfOpenings || 1 },
  ];

  return (
    <ApplyOpportunityPage
      headerTitle="Job Openings"
      infoCard={<SharedJobInfoCard data={targetData} metrics={metrics} />}
      data={targetData}
      type="Job"
      cancelPath="/student/opportunities/explore-job"
      continuePath="/student/opportunities/job-openings"
      continueButtonText="Continue Browsing Jobs"
    />
  );
};

export default ApplyJobs;
