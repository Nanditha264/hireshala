import { useLocation, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";
import ApplyOpportunityPage from "../../components/ApplyShared/ApplyOpportunityPage";
import SharedJobInfoCard from "../../components/ApplyShared/JobInfoCard";
import fallbackInternshipData from "./internshipData";
import { getPublicInternshipById } from "../../../../services/internship/publicInternshipService";
import { getPublicJobById } from "../../../../services/jobs/publicJobService";
import { formatLocation, formatStipendOrSalary } from "../../../../utils/helper/opportunityFormatter";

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

  return {
    id: item?._id,
    _id: item?._id,
    title: item?.title,
    company: companyName,
    logo,
    companyLogo: logo,
    companyId: item?.companyId,
    location: loc,
    stipend: stipendStr,
    salary: stipendStr,
    package: stipendStr,
    duration: item?.internshipDuration || "3 Months",
    experience: item?.internshipDuration || "3 Months",
    openings: item?.numberOfOpenings || 1,
    mode: displayMode,
    workMode: rawMode,
    postedByType: item?.postedByType,
    managedBy: item?.postedByType === "MANAGED_BY_Hireshala" ? "Managed by Hireshala" : "Direct Employer",
    type: "Internship",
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
  const [activeInternship, setActiveInternship] = useState(
    location.state?.internshipData || location.state?.jobData || null
  );

  const queryId = searchParams.get("id") || searchParams.get("slug");
  const selectedSlug = id || queryId || getSelectedSlug(location.state);

  useEffect(() => {
    const isValidId = Boolean(selectedSlug && /^[0-9a-fA-F]{24}$/.test(String(selectedSlug)));
    if (!isValidId) return;

    // Check if state data is actually a job
    if (activeInternship) {
      const oppType = String(activeInternship.opportunityType || activeInternship.type || "").toUpperCase();
      const isJob = oppType === "JOB" || Boolean(activeInternship.package || activeInternship.experience);
      if (isJob) {
        navigate(`/student/opportunities/job/apply/${selectedSlug}`, { replace: true, state: location.state });
        return;
      }
      return;
    }

    let isMounted = true;
    getPublicInternshipById(selectedSlug)
      .then((res) => {
        if (!isMounted) return;
        const item =
          res?.data?.data?.internship ||
          res?.data?.data?.data ||
          res?.data?.data ||
          res?.data;
        if (res?.success && item) {
          const oppType = String(item.opportunityType || item.type || "").toUpperCase();
          const isJob = oppType === "JOB" || Boolean(item.package || item.experience);
          if (isJob) {
            navigate(`/student/opportunities/job/apply/${selectedSlug}`, { replace: true });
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
              if (jobRes?.success && j) {
                navigate(`/student/opportunities/job/apply/${selectedSlug}`, { replace: true });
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
            if (jobRes?.success && j) {
              navigate(`/student/opportunities/job/apply/${selectedSlug}`, { replace: true });
            }
          })
          .catch(() => {});
      });

    return () => {
      isMounted = false;
    };
  }, [selectedSlug, activeInternship, navigate, location.state]);

  const targetData = activeInternship || fallbackInternshipData;

  const metrics = [
    { icon: Calendar, label: "DURATION", value: targetData.duration || targetData.internshipDuration || "3 Months" },
    { icon: MapPin, label: "LOCATION", value: targetData.location || "India" },
    { icon: Banknote, label: "STIPEND", value: targetData.stipend || targetData.salary || "Not Disclosed" },
    { icon: Building2, label: "OPENINGS", value: targetData.openings || targetData.numberOfOpenings || 1 },
  ];

  const returnPath = selectedSlug
    ? `/student/opportunities/internship/${selectedSlug}`
    : "/student/opportunities/internship";

  return (
    <ApplyOpportunityPage
      headerTitle="Internships"
      infoCard={<SharedJobInfoCard data={targetData} metrics={metrics} />}
      data={targetData}
      type="Internship"
      cancelPath={returnPath}
      continuePath={returnPath}
      continueButtonText="Continue Browsing Internships"
    />
  );
};

export default ApplyInternship;