import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { Eye, CheckCircle, XCircle } from "lucide-react";
import { DEFAULT_SHORTLISTED_CANDIDATES } from "./shortlistedMockData";
import {
  getRecruiterApplications,
  updateRecruiterApplicationStatus,
} from "../../../services/recuriter/recruiter-candidate&interview";
import {
  RecruiterPageHeader,
  RecruiterStatsCards,
  RecruiterFilters,
  CandidateTable,
  StatusConfirmModal,
} from "../common";
import CandidateProfilePanel from "../Applications/CandidateProfilePanel";

const Shortlisted = () => {
  const [candidates, setCandidates] = useState(DEFAULT_SHORTLISTED_CANDIDATES);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [opportunityType, setOpportunityType] = useState("All");
  const [positionFilter, setPositionFilter] = useState("All");
  const [statusToConfirm, setStatusToConfirm] = useState(null);

  // Live fetch shortlisted candidates from backend with fallback
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getRecruiterApplications({ status: "SHORTLISTED", limit: 100 })
      .then((res) => {
        if (!isMounted) return;
        const payload = res?.data?.data || res?.data;
        const apps =
          payload?.applications ||
          payload?.candidates ||
          (Array.isArray(payload) ? payload : []);

        if (Array.isArray(apps) && apps.length > 0) {
          const mapped = apps.map((item, idx) => {
            const candidateInfo = item.candidate || item.candidateId || item.applicant || {};
            const jobInfo = item.job || item.jobId || item.internship || item.internshipId || {};
            const isIntern =
              item.applicationType === "INTERNSHIP" ||
              Boolean(item.internship) ||
              Boolean(item.internshipId) ||
              (item.type || "").toLowerCase() === "internship";

            return {
              id: item._id || item.id || `shortlisted-${idx}`,
              applicationId: item._id || item.id,
              candidateId: candidateInfo._id || candidateInfo.id || item.candidateId,
              name: candidateInfo.fullName || candidateInfo.name || item.name || "Candidate",
              email: candidateInfo.email || item.email || "candidate@example.com",
              phone: candidateInfo.phone || candidateInfo.mobile || item.phone || item.mobile || "",
              mobile: candidateInfo.phone || candidateInfo.mobile || item.phone || item.mobile || "",
              location: candidateInfo.location || item.location || "",
              role: jobInfo.title || jobInfo.jobTitle || item.role || "Software Developer",
              department: jobInfo.department || item.department || "Engineering",
              type: isIntern ? "Internship" : "Full Time",
              experience: candidateInfo.experience || item.experience || "Fresher",
              skills: Array.isArray(candidateInfo.skills)
                ? candidateInfo.skills.join(", ")
                : (item.skills || "React, Node.js, SQL"),
              salary: jobInfo.package?.maxCTC
                ? `₹${jobInfo.package.minCTC || 4}–${jobInfo.package.maxCTC} LPA`
                : (item.salary || (isIntern ? "₹15,000" : "₹5–7 LPA")),
              salarySubtext: isIntern ? "Stipend / Month" : "Salary",
              shortlistedOn: item.updatedAt
                ? new Date(item.updatedAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : (item.shortlistedOn || "04 Oct 2026"),
              resume: candidateInfo.resume || item.resume || null,
              status: "Shortlisted",
            };
          });
          setCandidates(mapped);
        } else {
          setCandidates(DEFAULT_SHORTLISTED_CANDIDATES);
        }
      })
      .catch(() => {
        if (isMounted) setCandidates(DEFAULT_SHORTLISTED_CANDIDATES);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Summary stats cards
  const statsCards = useMemo(() => {
    const total = candidates.length;
    const jobs = candidates.filter((c) => {
      const t = (c.type || "").toLowerCase();
      return t === "full time" || t === "job";
    }).length;
    const internships = candidates.filter(
      (c) => (c.type || "").toLowerCase() === "internship"
    ).length;

    return [
      { id: "All", label: "Total Shortlisted", value: total },
      { id: "Jobs", label: "Jobs", value: jobs },
      { id: "Internships", label: "Internships", value: internships },
    ];
  }, [candidates]);

  // Selected candidate drawer / modal state
  const [selectedCandidateForDrawer, setSelectedCandidateForDrawer] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Dynamic position options list filtered by selected opportunity type
  const positionOptions = useMemo(() => {
    let pool = candidates;
    if (opportunityType !== "All") {
      pool = candidates.filter((c) => {
        const t = (c.type || "").toLowerCase();
        return opportunityType === "Jobs" ? (t === "full time" || t === "job") : t === "internship";
      });
    }
    const roles = pool.map((c) => c.role).filter(Boolean);
    return Array.from(new Set(roles));
  }, [candidates, opportunityType]);

  // When opportunityType changes or position is not in pool, reset to "All"
  useEffect(() => {
    if (positionFilter !== "All" && !positionOptions.includes(positionFilter)) {
      setPositionFilter("All");
    }
  }, [positionOptions, positionFilter]);

  const handleOpportunityChange = useCallback((newType) => {
    setOpportunityType(newType);
    setPositionFilter("All");
  }, []);

  // Filter candidates by Search, Opportunity (Jobs/Internships) and Position
  const filteredCandidates = useMemo(() => {
    return candidates.filter((item) => {
      // 1. Search Query
      if (searchTerm && searchTerm.trim()) {
        const q = searchTerm.toLowerCase().trim();
        const matches =
          (item.name || "").toLowerCase().includes(q) ||
          (item.role || "").toLowerCase().includes(q) ||
          (item.email || "").toLowerCase().includes(q) ||
          (item.skills || "").toLowerCase().includes(q) ||
          (item.department || "").toLowerCase().includes(q);
        if (!matches) return false;
      }

      // 2. Filter by Opportunity Type
      if (opportunityType !== "All") {
        const itemType = (item.type || "").toLowerCase();
        const matchesJob = opportunityType === "Jobs" && (itemType === "full time" || itemType === "job");
        const matchesIntern = opportunityType === "Internships" && itemType === "internship";
        if (!matchesJob && !matchesIntern) return false;
      }

      // 3. Filter by Position
      if (positionFilter !== "All") {
        if (item.role !== positionFilter) return false;
      }

      return true;
    });
  }, [candidates, searchTerm, opportunityType, positionFilter]);

  // Handlers
  const handleViewProfile = useCallback((candidate) => {
    setSelectedCandidateForDrawer(candidate);
    setIsDrawerOpen(true);
  }, []);

  const handleSelectCandidate = useCallback((candidate) => {
    setCandidates((prev) =>
      prev.filter(
        (c) =>
          c.id !== candidate.id &&
          c.applicationId !== candidate.applicationId
      )
    );
    if (candidate.applicationId) {
      updateRecruiterApplicationStatus(candidate.applicationId, "ACCEPTED").catch(
        () => {}
      );
    }
    toast.success(`${candidate.name} has been selected!`);
  }, []);

  const handleRejectCandidate = useCallback((candidate) => {
    setCandidates((prev) =>
      prev.filter(
        (c) =>
          c.id !== candidate.id &&
          c.applicationId !== candidate.applicationId
      )
    );
    if (candidate.applicationId) {
      updateRecruiterApplicationStatus(candidate.applicationId, "REJECTED").catch(
        () => {}
      );
    }
    toast.error(`${candidate.name} has been rejected.`);
  }, []);

  const handleConfirmStatusChange = () => {
    if (!statusToConfirm) return;
    if (statusToConfirm.statusCode === "ACCEPTED") {
      handleSelectCandidate(statusToConfirm.candidate);
    } else if (statusToConfirm.statusCode === "REJECTED") {
      handleRejectCandidate(statusToConfirm.candidate);
    }
    setStatusToConfirm(null);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Title & Subtitle */}
      <RecruiterPageHeader
        title="Shortlisted Candidates"
        subtitle="Manage candidates shortlisted for your jobs and internships."
      />

      {/* Top 3 Stat Cards */}
      <RecruiterStatsCards
        cards={statsCards}
        loading={loading}
        activeId={opportunityType}
        onSelect={handleOpportunityChange}
        gridColsClass="grid-cols-1 sm:grid-cols-3"
      />

      {/* Opportunity & Position Filters */}
      <RecruiterFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        opportunityType={opportunityType}
        onOpportunityChange={handleOpportunityChange}
        position={positionFilter}
        onPositionChange={setPositionFilter}
        positionOptions={positionOptions}
      />

      {/* Reusable Candidate Table */}
      <CandidateTable
        title="Shortlisted Candidates"
        candidates={filteredCandidates}
        loading={loading}
        emptyMessage="No shortlisted candidates found"
        emptySubtext="Try adjusting your filters or search query"
        dateLabel="SHORTLISTED ON"
        dateKey="shortlistedOn"
        showStatus={false}
        onViewProfile={handleViewProfile}
        renderActions={(candidate) => (
          <div className="inline-flex items-center gap-1.5">
           
            <button
              type="button"
              onClick={() => setStatusToConfirm({ candidate, statusCode: "ACCEPTED", statusLabel: "Selected" })}
              className="h-7 px-2.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100 bg-emerald-50 rounded-md transition-all border border-emerald-200/70 inline-flex items-center gap-1 cursor-pointer"
              title="Select Candidate"
            >
              <CheckCircle size={12} />
              <span>Select</span>
            </button>
            <button
              type="button"
              onClick={() => setStatusToConfirm({ candidate, statusCode: "REJECTED", statusLabel: "Rejected" })}
              className="h-7 px-2.5 text-xs font-medium text-rose-700 hover:bg-rose-100 bg-rose-50 rounded-md transition-all border border-rose-200/70 inline-flex items-center gap-1 cursor-pointer"
              title="Reject Candidate"
            >
              <XCircle size={12} />
              <span>Reject</span>
            </button>
            <button
              type="button"
              onClick={() => handleViewProfile(candidate)}
              className="h-7 px-2 text-xs font-medium text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 rounded-md transition-colors border border-slate-200 inline-flex items-center gap-1 cursor-pointer"
              title="View Profile"
            >
              <Eye size={12} />
              <span>View</span>
            </button>
          </div>
        )}
      />

      {/* Profile Drawer */}
      <CandidateProfilePanel
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedCandidateForDrawer(null);
        }}
        candidate={selectedCandidateForDrawer}
        onSelectCandidate={handleSelectCandidate}
        onRejectCandidate={handleRejectCandidate}
      />

      {/* Confirmation Modal Before Changing Status */}
      <StatusConfirmModal
        isOpen={Boolean(statusToConfirm)}
        candidate={statusToConfirm?.candidate}
        statusCode={statusToConfirm?.statusCode}
        statusLabel={statusToConfirm?.statusLabel}
        onClose={() => setStatusToConfirm(null)}
        onConfirm={handleConfirmStatusChange}
      />
    </div>
  );
};

export default Shortlisted;
