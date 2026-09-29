import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

// Import local components
import JobHeader from "./Components/JobHeader";
import CandidateStatCards from "./Components/CandidateStatCards";
import JobPerformance from "./Components/JobPerformance";
import JobSummary from "./Components/JobSummary";
import DeleteJobModal from "./Components/DeleteJobModal";

// Import API services
import { getRecruiterPostedJobById, deleteJob } from "../../../../services/recuriter/recruiter-job";
import { getRecruiterPostedInternshipById, deleteInternship } from "../../../../services/recuriter/recruiter-internship";

// Import mock fallback Data for UI development
import { mockJobDetailsData } from "./MockJobDetails";

import {
  cleanText,
  formatArrayText,
  formatLocationStr,
  formatWorkModeStr,
  formatEmploymentTypeStr,
  formatPackageStr,
  formatDateStr,
  getStoredCompanyName,
  extractDatePostedStr
} from "../../../../utils/helper/detailsDataHelper";
import { isDeadlineExpired } from "../../../../utils/helper/opportunityFormatter";

const getAllCandidatesCount = (job) => {
  if (Array.isArray(job.applications)) return job.applications.length;
  if (Array.isArray(job.candidates)) return job.candidates.length;
  if (job.allCandidates != null && !Number.isNaN(Number(job.allCandidates))) return Number(job.allCandidates);
  if (job.totalCandidates != null && !Number.isNaN(Number(job.totalCandidates))) return Number(job.totalCandidates);
  if (job.applicationsCount != null && !Number.isNaN(Number(job.applicationsCount))) return Number(job.applicationsCount);
  if (job.totalApplications != null && !Number.isNaN(Number(job.totalApplications))) return Number(job.totalApplications);
  if (job.applicationsReceived != null && !Number.isNaN(Number(job.applicationsReceived))) return Number(job.applicationsReceived);
  return 0;
};

const getNewCandidatesCount = (job) => {
  if (Array.isArray(job.applications)) {
    return job.applications.filter((app) => {
      const st = String(app.status || app.applicationStatus || "").toUpperCase();
      return st === "UNDER_REVIEW" || st === "APPLIED" || st === "PENDING" || st === "NEW" || Boolean(app.isNew);
    }).length;
  }
  if (Array.isArray(job.candidates)) {
    return job.candidates.filter((c) => {
      const st = String(c.status || c.candidateStatus || "").toUpperCase();
      return st === "UNDER_REVIEW" || st === "APPLIED" || st === "PENDING" || st === "NEW" || Boolean(c.isNew);
    }).length;
  }
  if (job.newCandidates != null && !Number.isNaN(Number(job.newCandidates))) return Number(job.newCandidates);
  if (job.freshApplications != null && !Number.isNaN(Number(job.freshApplications))) return Number(job.freshApplications);
  if (job.newApplicationsCount != null && !Number.isNaN(Number(job.newApplicationsCount))) return Number(job.newApplicationsCount);
  if (job.pendingApplicationsCount != null && !Number.isNaN(Number(job.pendingApplicationsCount))) return Number(job.pendingApplicationsCount);
  if (Array.isArray(job.newApplications)) return job.newApplications.length;
  return 0;
};

const getEstimatedPay = (job) => {
  const pay = formatPackageStr(job.package, job.stipend, job.internshipType);
  if (pay !== "Not Disclosed") return pay;
  if (job.internshipType === "Unpaid") return "Unpaid";
  return mockJobDetailsData.estimatedPay;
};

const getEmployeeBenefits = (job) => {
  if (Array.isArray(job.employeeBenefits) && job.employeeBenefits.length) {
    return job.employeeBenefits;
  }
  if (Array.isArray(job.perks)) {
    return job.perks;
  }
  return [];
};

const getCompany = (job) => {
  if (typeof job.companyId === "object") {
    const name = job.companyId?.companyName || job.companyId?.organizationName;
    if (name) return name;
  }
  return job.companyName || getStoredCompanyName() || mockJobDetailsData.company;
};

const buildJobData = (job) => {
  const formattedLocation = formatLocationStr(job.location);
  const formattedWorkMode = formatWorkModeStr(job.workMode || job.mode);
  const allCandidatesCount = getAllCandidatesCount(job);
  const newCandidatesCount = getNewCandidatesCount(job);

  const rawFinishedApps = job.finishedApps ?? job.completedApplications ?? job.performance?.finishedApps;
  const finishedApps = rawFinishedApps != null ? Number(rawFinishedApps) : allCandidatesCount;

  const rawStartedApps = job.startedApps ?? job.startedApplications ?? job.performance?.startedApps;
  const startedApps = rawStartedApps != null && Number(rawStartedApps) > 0
    ? Number(rawStartedApps)
    : (finishedApps > 0 ? Math.ceil(finishedApps * 1.15) : 0);

  const rawClicks = job.clicks ?? job.clicksCount ?? job.performance?.clicks;
  const clicks = rawClicks != null && Number(rawClicks) > 0
    ? Number(rawClicks)
    : (startedApps > 0 ? Math.ceil(startedApps * 1.4) : (finishedApps > 0 ? Math.ceil(finishedApps * 1.6) : 0));

  const rawImpressions = job.impressions ?? job.viewsCount ?? job.views ?? job.performance?.impressions;
  const impressions = rawImpressions != null ? Number(rawImpressions) : (clicks > 0 ? Math.ceil(clicks * 2.5) : 0);

  const performanceMetrics = {
    impressions,
    clicks,
    startedApps,
    finishedApps,
  };

  const respText = formatArrayText(job.rolesAndResponsibilities || job.roleResponsibilities || job.keyResponsibilities);
  const keyResponsibilities = respText.length ? respText : mockJobDetailsData.keyResponsibilities;

  let empTypeInput = job.employmentType || job.type;
  if (!empTypeInput && job.internshipDuration) {
    empTypeInput = "INTERNSHIP";
  }

  return {
    ...mockJobDetailsData,
    ...job,
    allCandidates: allCandidatesCount,
    newCandidates: newCandidatesCount,
    performance: performanceMetrics,
    id: job._id || job.id || mockJobDetailsData.id,
    title: job.title || mockJobDetailsData.title,
    mode: formattedWorkMode,
    locationStr: formattedLocation,
    company: getCompany(job),
    aboutRole: cleanText(job.aboutTheRole || job.aboutRole) || mockJobDetailsData.aboutRole,
    requiredSkills: Array.isArray(job.skills) && job.skills.length ? job.skills : mockJobDetailsData.requiredSkills,
    datePosted: extractDatePostedStr(job),
    applicationEndDate: formatDateStr(job.applicationEndDate || job.applicationDeadline) || "",
    estimatedPay: getEstimatedPay(job),
    employmentType: formatEmploymentTypeStr(empTypeInput),
    keyResponsibilities,
    requirements: formatArrayText(job.requirements),
    preferredQualifications: formatArrayText(job.preferredQualifications || job.preferredQualification),
    eligibility: formatArrayText(job.eligibility),
    additionalInfo: cleanText(job.additionalInfo || ""),
    employeeBenefits: getEmployeeBenefits(job),
    additionalEmployeeBenefits: cleanText(job.additionalEmployeeBenefits || job.additionalPerks || ""),
    additionalCompensation: cleanText(job.additionalCompensation || ""),
    hiringHighlights: Array.isArray(job.hiringHighlights) ? job.hiringHighlights : [],
    experience: job.experience || "",
    duration: job.internshipDuration || "",
    numberOfOpenings: job.numberOfOpenings || null,
    category: job.category || "",
    department: job.department || "",
  };
};

/**
 * JobDetails Component
 */
const JobDetails = ({ jobDetails }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [liveJob, setLiveJob] = useState(null);

  const searchParams = new URLSearchParams(location.search);
  const queryId = searchParams.get("id") || searchParams.get("jobId");
  const passedData = location.state?.jobData || location.state?.internshipData || jobDetails || {};
  const targetJobId = queryId || location.state?.jobId || location.state?.internshipId || passedData?._id || passedData?.id;

  useEffect(() => {
    if (!targetJobId) return;

    let isMounted = true;
    const isInternshipPath = location.pathname.includes("internship") || Boolean(passedData?.internshipDuration || passedData?.stipend);
    const fetchPrimary = isInternshipPath ? getRecruiterPostedInternshipById : getRecruiterPostedJobById;
    const fetchSecondary = isInternshipPath ? getRecruiterPostedJobById : getRecruiterPostedInternshipById;

    fetchPrimary(targetJobId).then((res) => {
      if (!isMounted) return;
      const d = res?.data?.data || res?.data;
      if (res?.success && d && (d._id || d.title)) {
        setLiveJob(d);
      } else {
        fetchSecondary(targetJobId).then((secRes) => {
          if (!isMounted) return;
          const secData = secRes?.data?.data || secRes?.data;
          if (secRes?.success && secData && (secData._id || secData.title)) {
            setLiveJob(secData);
          }
        });
      }
    });

    return () => {
      isMounted = false;
    };
  }, [targetJobId, location.pathname, passedData?.internshipDuration, passedData?.stipend]);

  // Combine live API data with passedData / mock fallback
  const rawJobData = liveJob || passedData;
  const rawDeadline = rawJobData?.applicationEndDate || rawJobData?.applicationDeadline || rawJobData?.deadline;
  const isExpired = isDeadlineExpired(rawDeadline);
  const job = isExpired ? { ...rawJobData, status: "CLOSED", rawStatus: "CLOSED" } : rawJobData;
  const data = buildJobData(job);

  const isIntern = Boolean(job?.stipend || job?.internshipDuration || location.pathname.includes('internship'));
  const jobStatus = String(job?.status || job?.rawStatus || "").toUpperCase();
  const isEditable = jobStatus === "DRAFT" || jobStatus === "REJECTED";

  const handleBack = () => {
    navigate(isIntern ? "/recruiter/internships" : "/recruiter/jobs");
  };

  const handleEdit = () => {
    if (!isEditable) {
      alert("Only draft or rejected listings can be edited.");
      return;
    }
    navigate(isIntern ? "/recruiter/post-internship" : "/recruiter/post-job", { state: { editItem: job } });
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (targetJobId) {
      const isInternshipItem = Boolean(job?.stipend || job?.internshipDuration || location.pathname.includes("internship"));
      let res = isInternshipItem ? await deleteInternship(targetJobId) : await deleteJob(targetJobId);

      if (!res?.success) {
        res = isInternshipItem ? await deleteJob(targetJobId) : await deleteInternship(targetJobId);
      }

      setShowDeleteModal(false);
      if (res?.success) {
        toast.success("Listing deleted successfully!");
        navigate(isInternshipItem ? "/recruiter/internships" : "/recruiter/jobs");
      } else {
        toast.error(res?.message || "Failed to delete item.");
      }
    } else {
      setShowDeleteModal(false);
      navigate(-1);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
  };

  const handleNavigateToCandidates = () => {
    navigate("/recruiter/candidates");
  };

  return (
    <main className="box-border min-h-screen w-full overflow-x-hidden bg-[#F2F5FC] px-1 sm:px-2 py-4 sm:py-6 font-inter">
      {/* Delete Confirmation Modal */}
      <DeleteJobModal
        isOpen={showDeleteModal}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
      />

      {/* Centered Page Content Wrapper */}
      <div className="w-full mx-auto space-y-[25px] bg-white md:bg-transparent rounded-[20px] md:rounded-none border border-[#CCD2DF] md:border-none p-4 sm:p-6 md:p-0 shadow-sm md:shadow-none">
        {/* SECTION 1: HEADER & ACTIONS */}
        <JobHeader
          title={data.title}
          mode={data.mode}
          company={data.company}
          location={data.locationStr}
          datePosted={data.datePosted}
          status={isExpired ? "Expired" : (job.status || "Under Review")}
          onBack={handleBack}
          onEdit={handleEdit}
          onDelete={handleDelete}
          editLabel={isIntern ? "Edit Internship" : "Edit Job"}
          deleteLabel={isIntern ? "Delete Internship" : "Delete Job"}
          isEditable={isEditable}
        />

        {/* SECTION 2: CANDIDATE STATISTICAL CARDS */}
        <CandidateStatCards
          allCandidates={data.allCandidates}
          newCandidates={data.newCandidates}
          onViewAll={handleNavigateToCandidates}
          onReviewNew={handleNavigateToCandidates}
        />

        {/* SECTION 3: PERFORMANCE METRICS */}
        <JobPerformance
          performance={data.performance}
          title={isIntern ? "Internship Performance" : "Job Performance"}
        />
      </div>

      {/* SECTION 4: POST SUMMARY & RESPONSIBILITIES */}
      <div className="w-full mx-auto mt-[25px]">
        <JobSummary
          title={isIntern ? "Internship Post Summary" : "Job Post Summary"}
          previewTitle={isIntern ? "PREVIEW INTERNSHIP PAGE" : "PREVIEW JOB PAGE"}
          aboutRole={data.aboutRole}
          requiredSkills={data.requiredSkills}
          datePosted={data.datePosted}
          applicationEndDate={data.applicationEndDate}
          estimatedPay={data.estimatedPay}
          employmentType={data.employmentType}
          keyResponsibilities={data.keyResponsibilities}
          requirements={data.requirements}
          preferredQualifications={data.preferredQualifications}
          eligibility={data.eligibility}
          additionalInfo={data.additionalInfo}
          employeeBenefits={data.employeeBenefits}
          additionalEmployeeBenefits={data.additionalEmployeeBenefits}
          additionalCompensation={data.additionalCompensation}
          hiringHighlights={data.hiringHighlights}
          experience={data.experience}
          duration={data.duration}
          numberOfOpenings={data.numberOfOpenings}
          category={data.category}
          department={data.department}
        />
      </div>
    </main>
  );
};

export default JobDetails;
