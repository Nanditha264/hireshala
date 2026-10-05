import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getRecruiterApplicationStats,
  getRecruiterApplications,
  getCandidateApplicationProfile,
  updateRecruiterApplicationStatus,
} from "../../../services/recuriter/recruiter-candidate&interview";
import { getRecruiterPostedJobs } from "../../../services/recuriter/recruiter-job";

import CandidateFilters from "./CandidateFilters";
import CandidateStats from "./CandidateStats";
import CandidatesTable from "./CandidatesTable";
import CandidateProfilePanel from "./CandidateProfilePanel";
import ScheduleInterviewCalendarModal from "./ScheduleInterviewCalendarModal";

const STATUS_OPTIONS = [
  "All",
  "New",
  "Interview Scheduled",
  "Shortlisted",
  "Under Review",
  "Rejected",
];

// Helper to normalize stxatus strings (e.g., "SHORTLISTED" -> "Shortlisted", "APPLIED" -> "Applied")
const normalizeStatus = (rawStatus) => {
  if (!rawStatus) return "New";
  const key = String(rawStatus).toLowerCase().replace(/[\s-]+/g, "_");
  const map = {
    new: "New",
    applied: "Applied",
    shortlisted: "Shortlisted",
    interview_scheduled: "Interview Scheduled",
    interview: "Interview Scheduled",
    under_review: "Under Review",
    rejected: "Rejected",
    accepted: "Shortlisted",
  };
  return map[key] || rawStatus;
};

// Helper to safely format s ISO datess to "YYYY-MM-DD"
const formatDate = (dateStr) => {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  } catch {
    return dateStr;
  }
};

// Helper to safely extract candidate object from application item
const extractCandidateInfo = (item) => {
  const sources = [item?.candidate, item?.candidateId, item?.applicant, item?.user];
  for (const src of sources) {
    if (src && typeof src === "object") return src;
  }
  return {};
};

// Helper to safely extract job/internship object from application item
const extractJobInfo = (item) => {
  const sources = [
    item?.job,
    item?.jobId,
    item?.internship,
    item?.internshipId,
    item?.opportunity,
    item?.opportunityId,
  ];
  for (const src of sources) {
    if (src && typeof src === "object") return src;
  }
  return {};
};

// Helper to resolve candidate display name
const extractCandidateName = (candidateInfo, item) => {
  if (candidateInfo.fullName) return candidateInfo.fullName;
  if (candidateInfo.name) return candidateInfo.name;
  if (candidateInfo.firstName) {
    return `${candidateInfo.firstName} ${candidateInfo.lastName || ""}`.trim();
  }
  if (candidateInfo.userId?.fullName) return candidateInfo.userId.fullName;
  if (candidateInfo.userId?.name) return candidateInfo.userId.name;
  if (item.candidateName) return item.candidateName;
  if (item.applicantName) return item.applicantName;
  if (item.name) return item.name;
  if (candidateInfo.email) return candidateInfo.email.split("@")[0];
  if (item.email) return item.email.split("@")[0];
  return "Applicant";
};

// Helper to resolve role title
const extractRoleName = (jobInfo, item, defaultRole) => {
  return (
    jobInfo.title ||
    jobInfo.jobTitle ||
    jobInfo.role ||
    item.jobTitle ||
    item.role ||
    item.title ||
    defaultRole ||
    "Candidate"
  );
};

// Helper to resolve resume details
const extractResume = (candidateInfo, item) => {
  return (
    candidateInfo.resume ||
    item.resume || {
      url: candidateInfo.resumeUrl || item.resumeUrl,
      email: candidateInfo.email || item.email,
      phone: candidateInfo.phone || item.phone,
      location: candidateInfo.location || item.location,
    }
  );
};

// Helper to normalize a single application record
const mapApplicationItem = (item, index, defaultRole) => {
  const candidateInfo = extractCandidateInfo(item);
  const jobInfo = extractJobInfo(item);
  const isInternship =
    item.applicationType?.toUpperCase() === "INTERNSHIP" ||
    item.type?.toUpperCase() === "INTERNSHIP" ||
    Boolean(item.internshipId || item.internship);

  const oppType = isInternship ? "Internship" : "Job";
  const itemStatus = normalizeStatus(item.status || "New");

  return {
    id: item._id || item.id || `app-${index}`,
    _id: item._id || item.id,
    candidateId: candidateInfo._id || candidateInfo.id || item.candidateId,
    applicationId: item._id || item.id,
    jobId: jobInfo._id || item.jobId,
    internshipId: item.internshipId || item.internship?._id,
    type: oppType,
    applicationType: oppType === "Internship" ? "INTERNSHIP" : "JOB",
    name: extractCandidateName(candidateInfo, item),
    role: extractRoleName(jobInfo, item, defaultRole),
    appliedDate: formatDate(item.appliedDate || item.createdAt),
    status: itemStatus,
    action:
      itemStatus === "Shortlisted"
        ? "Schedule Interview"
        : "View Profile",
    resume: extractResume(candidateInfo, item),
    email: candidateInfo.email || item.email,
    phone: candidateInfo.phone || item.phone,
    location: candidateInfo.location || item.location,
  };
};

const Candidates = () => {
  const [searchParams] = useSearchParams();

  // Search & Filter state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [job, setJob] = useState("All");
  const [filterType, setFilterType] = useState("All"); // "All" | "Internships" | "Jobs"
  const [jobOptionsList, setJobOptionsList] = useState([]);

  // Sync status state from URL query searchParam (e.g. ?status=Shortlisted)
  useEffect(() => {
    const statusParam = searchParams.get("status");
    if (statusParam) {
      setStatus(statusParam);
    }
  }, [searchParams]);

  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // Data & Loading states
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [candidates, setCandidates] = useState([]);
  const [tableLoading, setTableLoading] = useState(true);

  // Drawer & Modal states
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [interviewCandidate, setInterviewCandidate] = useState(null);

  const filteredStatusOptions = useMemo(() => {
    return STATUS_OPTIONS.filter((opt) => opt.toLowerCase() !== "status");
  }, []);

  // 1. Debounce Search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPagination((prev) => ({ ...prev, page: 1 }));
    }, 350);
    return () => clearTimeout(handler);
  }, [search]);

  // 2. Fetch Recruiter Application Stats
  const fetchStats = useCallback(async () => {
    try {
      const res = await getRecruiterApplicationStats();
      if (res.success && res.data) {
        const statsPayload = res.data.data || res.data;
        setStats(statsPayload);
      } else {
        setStats({ totalApplicant: 0, newApplicant: 0, shortlisted: 0, interview: 0 });
      }
    } catch {
      setStats({ totalApplicant: 0, newApplicant: 0, shortlisted: 0, interview: 0 });
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // 3. Fetch Recruiter Posted Jobs
  useEffect(() => {
    let isMounted = true;
    const loadJobs = async () => {
      try {
        const res = await getRecruiterPostedJobs({ limit: 50 });
        if (isMounted && res.success && res.data) {
          const jobsData = res.data.data?.jobs || res.data.jobs || [];
          if (jobsData.length > 0) {
            const titles = [...new Set(jobsData.map((j) => j.title).filter(Boolean))];
            if (titles.length > 0) {
              setJobOptionsList(titles);
            }
          }
        }
      } catch (err) {
        console.warn("Could not fetch recruiter posted jobs:", err);
      }
    };

    loadJobs();
    return () => {
      isMounted = false;
    };
  }, []);

  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Reactive data fetching
  useEffect(() => {
    let isMounted = true;
    getRecruiterApplicationStats()
      .then((res) => {
        if (!isMounted) return;
        if (res.success && res.data) {
          setStats(res.data.data || res.data);
        } else {
          setStats({ totalApplicant: 0, newApplicant: 0, shortlisted: 0, interview: 0 });
        }
      })
      .catch(() => {
        if (isMounted) setStats({ totalApplicant: 0, newApplicant: 0, shortlisted: 0, interview: 0 });
      })
      .finally(() => {
        if (isMounted) setStatsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [refreshTrigger]);

  useEffect(() => {
    let isMounted = true;
    const apiParams = {
      page: 1,
      limit: 100,
      search: debouncedSearch,
      status: status === "All" ? "" : status,
    };

    if (filterType === "Internships") {
      apiParams.applicationType = "INTERNSHIP";
      apiParams.type = "INTERNSHIP";
    } else if (filterType === "Jobs") {
      apiParams.applicationType = "JOB";
      apiParams.type = "JOB";
    }

    getRecruiterApplications(apiParams)
      .then((res) => {
        if (!isMounted) return;
        if (!res?.success || !res?.data) {
          setCandidates([]);
          setPagination((prev) => ({ ...prev, total: 0, totalPages: 1 }));
          return;
        }

        const payload = res.data.data || res.data;
        console.log("[Live Applications API Response from Backend]:", payload);
        const apps =
          payload.applications ||
          payload.candidates ||
          (Array.isArray(payload) ? payload : []);

        if (!Array.isArray(apps) || apps.length === 0) {
          setCandidates([]);
          setPagination((prev) => ({ ...prev, total: 0, totalPages: 1 }));
          return;
        }

        const defaultRole = jobOptionsList[0] || "Candidate";
        const normalized = apps.map((item, index) =>
          mapApplicationItem(item, index, defaultRole)
        );

        let filtered = normalized;

        // 1. Filter by Opportunity Type (Internships vs Jobs)
        if (filterType === "Internships") {
          filtered = filtered.filter(
            (app) =>
              app.type?.toLowerCase() === "internship" ||
              app.applicationType?.toUpperCase() === "INTERNSHIP"
          );
        } else if (filterType === "Jobs") {
          filtered = filtered.filter(
            (app) =>
              app.type?.toLowerCase() === "job" ||
              app.applicationType?.toUpperCase() === "JOB"
          );
        }

        // 2. Filter by Status
        if (status && status !== "All") {
          const target = status.toLowerCase().replace(/[\s-]+/g, "_");
          filtered = filtered.filter((app) => {
            const raw = (app.status || "").toLowerCase().replace(/[\s-]+/g, "_");
            if (target === "new" || target === "applied") {
              return raw === "new" || raw === "applied";
            }
            if (target === "interview_scheduled" || target === "interview") {
              return raw === "interview_scheduled" || raw === "interview";
            }
            return raw === target;
          });
        }

        // 3. Filter by Search Query
        if (debouncedSearch?.trim()) {
          const q = debouncedSearch.trim().toLowerCase();
          filtered = filtered.filter(
            (app) =>
              (app.name || "").toLowerCase().includes(q) ||
              (app.role || "").toLowerCase().includes(q) ||
              (app.status || "").toLowerCase().includes(q) ||
              (app.type || "").toLowerCase().includes(q) ||
              (app.email || "").toLowerCase().includes(q)
          );
        }

        const total = filtered.length;
        const totalPages = Math.max(1, Math.ceil(total / pagination.limit));
        const startIndex = (pagination.page - 1) * pagination.limit;
        const pageItems = filtered.slice(startIndex, startIndex + pagination.limit);

        setCandidates(pageItems);
        setPagination((prev) => ({
          ...prev,
          total,
          totalPages,
        }));
      })
      .catch((err) => {
        console.error("Error loading applications:", err);
        if (isMounted) {
          setCandidates([]);
          setPagination((prev) => ({ ...prev, total: 0, totalPages: 1 }));
        }
      })
      .finally(() => {
        if (isMounted) setTableLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [pagination.page, pagination.limit, debouncedSearch, status, filterType, jobOptionsList, refreshTrigger]);

  // 5. View Profile Handler
  const handleViewProfile = async (candidate) => {
    setSelectedCandidate(candidate);

    const profileId =
      candidate.candidateId ||
      candidate._id ||
      candidate.id ||
      candidate.applicationId;

    if (!profileId) return;

    setProfileLoading(true);
    try {
      const res = await getCandidateApplicationProfile(profileId);
      if (res.success && res.data) {
        const liveProfile = res.data.data || res.data;
        setSelectedCandidate((prev) => ({
          ...(prev || candidate),
          ...liveProfile,
          name: liveProfile.fullName || liveProfile.name || prev?.name,
          resume: liveProfile.resume || prev?.resume,
        }));
      }
    } catch (err) {
      console.warn("Could not fetch detailed profile from API:", err);
    } finally {
      setProfileLoading(false);
    }
  };

  const handleCloseProfile = () => {
    setSelectedCandidate(null);
  };

  // 6. Schedule Interview Modal Handlers
  const handleScheduleInterview = (candidate) => {
    setInterviewCandidate(candidate);
  };

  const handleCloseInterviewModal = () => {
    setInterviewCandidate(null);
  };

  const handleInterviewScheduledSuccess = () => {
    fetchStats();
    setRefreshTrigger((prev) => prev + 1);
    if (selectedCandidate) {
      setSelectedCandidate((prev) =>
        prev ? { ...prev, status: "Interview Scheduled" } : null
      );
    }
  };

  const [updatingCandidateId, setUpdatingCandidateId] = useState(null);

  // 7. Update Application Status Handler
  const handleUpdateStatus = async (candidate, statusCode, statusLabel) => {
    const appId = candidate.applicationId || candidate.id || candidate._id;
    if (!appId) {
      toast.error("Application ID not found");
      return;
    }

    setUpdatingCandidateId(appId);
    try {
      const res = await updateRecruiterApplicationStatus(appId, statusCode);
      if (res.success) {
        toast.success(`Status updated to ${statusLabel}`);
        const normalized = normalizeStatus(statusCode);
        setCandidates((prevList) =>
          prevList.map((c) => {
            const cId = c.applicationId || c.id || c._id;
            if (cId === appId) {
              return {
                ...c,
                status: normalized,
                action:
                  normalized === "Shortlisted"
                    ? "Schedule Interview"
                    : "View Profile",
              };
            }
            return c;
          })
        );
        fetchStats();
        setRefreshTrigger((prev) => prev + 1);
      } else {
        toast.error(res.message || "Failed to update status");
      }
    } catch (err) {
      console.error("Status update error:", err);
      toast.error("Error updating application status");
    } finally {
      setUpdatingCandidateId(null);
    }
  };

  return (
    <div className="box-border flex min-w-0 w-full flex-col overflow-x-clip px-4 py-4 sm:px-5 sm:py-6 md:px-6 lg:px-7">
      {/* Page Header */}
      <div className="mb-5 mt-[-18px] min-w-0 sm:mb-2">
        <h1 className="whitespace-nowrap text-[1.375rem] font-bold text-[#111827] sm:text-2xl sm:font-semibold lg:text-3xl">
          Candidates &amp; Interviews
        </h1>
        <p className="mt-1.5 text-[0.8125rem] text-[#6B7280] sm:text-sm">
          Manage and screen applicants for your active listings.
        </p>
      </div>

      {/* Stats Section */}
      <div className="w-full min-w-0">
        <CandidateStats stats={stats} loading={statsLoading} />
      </div>

      {/* Filters Section */}
      <div className="relative mt-5 w-full min-w-0 sm:mt-6">
        <CandidateFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={(newStatus) => {
            setStatus(newStatus);
            setPagination((p) => ({ ...p, page: 1 }));
          }}
          filterType={filterType}
          setFilterType={(newFilter) => {
            setFilterType(newFilter);
            setPagination((p) => ({ ...p, page: 1 }));
          }}
          statusOptions={filteredStatusOptions}
        />
      </div>

      {/* Candidates Table Section */}
      <div className="mt-5 w-full min-w-0 sm:mt-6">
        <CandidatesTable
          candidates={candidates}
          loading={tableLoading}
          updatingCandidateId={updatingCandidateId}
          pagination={pagination}
          onPageChange={(page) => setPagination((prev) => ({ ...prev, page }))}
          onLimitChange={(limit) =>
            setPagination((prev) => ({ ...prev, limit, page: 1 }))
          }
          onViewProfile={handleViewProfile}
          onScheduleInterview={handleScheduleInterview}
          onUpdateStatus={handleUpdateStatus}
        />
      </div>

      {/* Candidate Profile Slide-Over Panel */}
      <CandidateProfilePanel
        candidate={selectedCandidate}
        loading={profileLoading}
        onClose={handleCloseProfile}
        onScheduleInterview={handleScheduleInterview}
      />

      {/* Schedule Interview Calendar Modal Dialog */}
      {interviewCandidate && (
        <ScheduleInterviewCalendarModal
          candidate={interviewCandidate}
          onClose={handleCloseInterviewModal}
          onSuccess={handleInterviewScheduledSuccess}
        />
      )}
    </div>
  );
};

export default Candidates;