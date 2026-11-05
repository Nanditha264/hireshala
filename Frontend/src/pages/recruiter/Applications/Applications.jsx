import { useCallback, useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getRecruiterApplicationStats,
  getRecruiterApplications,
  getCandidateApplicationProfile,
  updateRecruiterApplicationStatus,
} from "../../../services/recuriter/recruiter-candidate&interview";
import { getRecruiterPostedJobs } from "../../../services/recuriter/recruiter-job";
import { DEFAULT_MOCK_CANDIDATES } from "./applicationMockData";

import ApplicationHeader from "./ApplicationHeader";
import ApplicationStats from "./ApplicationStats";
import ApplicationFilters from "./ApplicationFilters";
import ApplicationTable from "./ApplicationTable";
import CandidateProfilePanel from "./CandidateProfilePanel";
import ScheduleInterviewCalendarModal from "./ScheduleInterviewCalendarModal";
import JoiningModal from "../selected/JoiningModal";
import { mapRecruiterApplication } from "../common";


const Applications = () => {
  const [searchParams] = useSearchParams();

  // Filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("All");
  const [filterType, setFilterType] = useState("All"); // "All" | "Internships" | "Jobs"
  const [position, setPosition] = useState("All");
  const [allCandidatesPool, setAllCandidatesPool] = useState([]);

  // Dynamic position options list
  const positionOptions = useMemo(() => {
    const source =
      allCandidatesPool && allCandidatesPool.length > 0
        ? allCandidatesPool
        : DEFAULT_MOCK_CANDIDATES;
    let pool = source;
    if (filterType !== "All") {
      pool = source.filter((c) => {
        const t = (c.type || "").toLowerCase();
        return filterType === "Jobs"
          ? t === "full time" || t === "job" || c.applicationType?.toUpperCase() === "JOB"
          : t === "internship" || c.applicationType?.toUpperCase() === "INTERNSHIP";
      });
    }
    const roles = pool.map((c) => c.role).filter(Boolean);
    return Array.from(new Set(roles)).sort();
  }, [allCandidatesPool, filterType]);

  // Reset position if not in options
  useEffect(() => {
    if (position !== "All" && !positionOptions.includes(position)) {
      setPosition("All");
    }
  }, [positionOptions, position]);

  // Sync status & search state from URL query (e.g., ?status=Shortlisted or ?job=React)
  useEffect(() => {
    const statusParam = searchParams.get("status");
    if (statusParam) {
      setStatus(statusParam);
    }
    const searchParam = searchParams.get("search") || searchParams.get("job") || searchParams.get("role");
    if (searchParam) {
      setSearchTerm(searchParam);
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
  const [updatingCandidateId, setUpdatingCandidateId] = useState(null);
  const [joiningCandidate, setJoiningCandidate] = useState(null);
  const [isJoiningModalOpen, setIsJoiningModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Fetch Application Stats
  const fetchStats = useCallback(async () => {
    try {
      const res = await getRecruiterApplicationStats();
      if (res.success && res.data) {
        setStats(res.data.data || res.data);
      } else {
        setStats({ totalApplications: 4, applied: 2, shortlisted: 1, selected: 1 });
      }
    } catch {
      setStats({ totalApplications: 4, applied: 2, shortlisted: 1, selected: 1 });
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats, refreshTrigger]);

  // Fetch Applications Data
  useEffect(() => {
    let isMounted = true;
    const apiParams = {
      page: 1,
      limit: 100,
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
        const apps =
          payload.applications ||
          payload.candidates ||
          (Array.isArray(payload) ? payload : []);

        if (!Array.isArray(apps) || apps.length === 0) {
          setAllCandidatesPool(DEFAULT_MOCK_CANDIDATES);
          setCandidates([]);
          setPagination((prev) => ({ ...prev, total: 0, totalPages: 1 }));
          return;
        }

        const normalized = apps.map((item, index) =>
          mapRecruiterApplication(item, index, "New")
        );
        setAllCandidatesPool(normalized);

        let filtered = normalized;

        if (filterType === "Internships") {
          filtered = filtered.filter(
            (app) =>
              app.type?.toLowerCase() === "internship" ||
              app.applicationType?.toUpperCase() === "INTERNSHIP"
          );
        } else if (filterType === "Jobs") {
          filtered = filtered.filter(
            (app) =>
              app.type?.toLowerCase() === "full time" ||
              app.type?.toLowerCase() === "job" ||
              app.applicationType?.toUpperCase() === "JOB"
          );
        }

        if (position && position !== "All") {
          filtered = filtered.filter((app) => app.role === position);
        }

        if (status && status !== "All") {
          const target = status.toLowerCase().replace(/[\s-]+/g, "_");
          filtered = filtered.filter((app) => {
            const raw = (app.status || "").toLowerCase().replace(/[\s-]+/g, "_");
            const joinRaw = (app.joiningStatus || "").toLowerCase().replace(/[\s-]+/g, "_");
            if (target === "new" || target === "applied") {
              return raw === "new" || raw === "applied";
            }
            if (target === "interview_scheduled" || target === "interview") {
              return raw === "interview_scheduled" || raw === "interview";
            }
            if (target === "selected" || target === "accepted") {
              return (
                raw === "selected" ||
                raw === "accepted" ||
                raw === "joined" ||
                raw === "offer_accepted" ||
                raw === "joining_pending" ||
                raw === "not_joined" ||
                raw === "offer_declined" ||
                joinRaw === "joined" ||
                joinRaw === "offer_accepted" ||
                joinRaw === "joining_pending" ||
                joinRaw === "not_joined" ||
                joinRaw === "offer_declined" ||
                Boolean(app.joiningStatus)
              );
            }
            return raw === target || joinRaw === target;
          });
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
          setAllCandidatesPool(DEFAULT_MOCK_CANDIDATES);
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
  }, [pagination.page, pagination.limit, status, filterType, position, refreshTrigger]);

  const handleViewProfile = async (candidate) => {
    setSelectedCandidate(candidate);
    const targetId = candidate.applicationId || candidate.id || candidate._id || candidate.candidateId;
    if (!targetId) return;

    setProfileLoading(true);
    try {
      const res = await getCandidateApplicationProfile(targetId);
      if (res.success && res.data) {
        const fullProfile = res.data.data || res.data;
        setSelectedCandidate((prev) => ({
          ...prev,
          ...fullProfile,
          resume: fullProfile.resume || prev?.resume,
          resumeUrl: fullProfile.resume?.url || fullProfile.resume?.secureUrl || prev?.resumeUrl,
        }));
      }
    } catch (err) {
      console.warn("Could not fetch detailed profile:", err);
    } finally {
      setProfileLoading(false);
    }
  };

  const handleCloseProfile = () => {
    setSelectedCandidate(null);
  };

  const handleScheduleInterview = (candidate) => {
    setSelectedCandidate(null);
    setInterviewCandidate(candidate);
  };

  const handleCloseInterviewModal = () => {
    setInterviewCandidate(null);
  };

  const handleInterviewScheduledSuccess = (candidate, dateStr) => {
    const updatedStatus = "Interview Scheduled";
    const targetId = candidate.applicationId || candidate.id || candidate._id;

    setCandidates((prev) =>
      prev.map((c) => {
        const currentId = c.applicationId || c.id || c._id;
        if (currentId === targetId) {
          return {
            ...c,
            status: updatedStatus,
            scheduledDate: dateStr,
          };
        }
        return c;
      })
    );
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleUpdateStatus = async (candidate, newStatusCode, newStatusLabel) => {
    const targetId = candidate.applicationId || candidate.id || candidate._id;
    if (!targetId) {
      toast.error("Application ID is missing");
      return;
    }

    setUpdatingCandidateId(targetId);
    try {
      const res = await updateRecruiterApplicationStatus(targetId, newStatusCode);
      if (res.success) {
        toast.success(`Application status updated to "${newStatusLabel}"`);
        setCandidates((prev) =>
          prev.map((c) => {
            const id = c.applicationId || c.id || c._id;
            if (id === targetId) {
              return {
                ...c,
                status: newStatusLabel,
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

  const handleOpenJoiningModal = (candidate) => {
    setJoiningCandidate(candidate);
    setIsJoiningModalOpen(true);
  };

  const handleConfirmJoining = (candidate, details) => {
    const updatedStatus = details.joiningStatus;
    const targetId = candidate.applicationId || candidate.id || candidate._id;

    setCandidates((prev) =>
      prev.map((c) => {
        const currentId = c.applicationId || c.id || c._id;
        if (currentId === targetId) {
          return {
            ...c,
            status: updatedStatus,
            joiningStatus: details.joiningStatus,
            joiningDate: details.joiningDate,
            workMode: details.workMode,
            notes: details.notes,
          };
        }
        return c;
      })
    );

    if (candidate.applicationId) {
      updateRecruiterApplicationStatus(candidate.applicationId, details.joiningStatus).catch(() => {});
    }

    toast.success(`Status updated for ${candidate.name} to "${details.joiningStatus}"!`);
    setIsJoiningModalOpen(false);
    setJoiningCandidate(null);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <ApplicationHeader />

      {/* Stats Cards */}
      <div className="w-full min-w-0">
        <ApplicationStats
          stats={stats}
          loading={statsLoading}
          activeStatus={status}
          onStatusSelect={(s) => {
            setStatus(s);
            setPagination((p) => ({ ...p, page: 1 }));
          }}
        />
      </div>

      {/* Filters Bar */}
      <div className="relative w-full min-w-0">
        <ApplicationFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          status={status}
          setStatus={(newStatus) => {
            setStatus(newStatus);
            setPagination((p) => ({ ...p, page: 1 }));
          }}
          filterType={filterType}
          setFilterType={(newFilter) => {
            setFilterType(newFilter);
            setPosition("All");
            setPagination((p) => ({ ...p, page: 1 }));
          }}
          position={position}
          setPosition={(newPos) => {
            setPosition(newPos);
            setPagination((p) => ({ ...p, page: 1 }));
          }}
          positionOptions={positionOptions}
        />
      </div>

      {/* Applications Table */}
      <div className="w-full min-w-0">
        <ApplicationTable
          candidates={candidates}
          loading={tableLoading}
          searchTerm={searchTerm}
          filterType={filterType}
          status={status}
          position={position}
          updatingCandidateId={updatingCandidateId}
          pagination={pagination}
          onPageChange={(page) => setPagination((prev) => ({ ...prev, page }))}
          onLimitChange={(limit) =>
            setPagination((prev) => ({ ...prev, limit, page: 1 }))
          }
          onViewProfile={handleViewProfile}
          onScheduleInterview={handleScheduleInterview}
          onUpdateStatus={handleUpdateStatus}
          onUpdateJoining={handleOpenJoiningModal}
        />
      </div>

      {/* Profile Drawer */}
      <CandidateProfilePanel
        candidate={selectedCandidate}
        loading={profileLoading}
        onClose={handleCloseProfile}
        onScheduleInterview={handleScheduleInterview}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* Schedule Interview Modal */}
      {interviewCandidate && (
        <ScheduleInterviewCalendarModal
          candidate={interviewCandidate}
          onClose={handleCloseInterviewModal}
          onSuccess={handleInterviewScheduledSuccess}
        />
      )}

      {/* Joining Status Modal */}
      <JoiningModal
        isOpen={isJoiningModalOpen}
        onClose={() => {
          setIsJoiningModalOpen(false);
          setJoiningCandidate(null);
        }}
        candidate={joiningCandidate}
        onConfirmJoining={handleConfirmJoining}
      />
    </div>
  );
};

export default Applications;
