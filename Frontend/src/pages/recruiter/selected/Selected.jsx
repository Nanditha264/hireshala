import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { Eye, UserCheck } from "lucide-react";
import { DEFAULT_SELECTED_CANDIDATES } from "./selectedMockData";
import {
  getRecruiterApplications,
  updateRecruiterApplicationStatus,
} from "../../../services/recuriter/recruiter-candidate&interview";
import {
  RecruiterPageHeader,
  RecruiterStatsCards,
  RecruiterFilters,
  CandidateTable,
} from "../common";
import CandidateProfilePanel from "../Applications/CandidateProfilePanel";
import JoiningModal from "./JoiningModal";

const Selected = () => {
  const [candidates, setCandidates] = useState(DEFAULT_SELECTED_CANDIDATES);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [opportunityType, setOpportunityType] = useState("All");
  const [positionFilter, setPositionFilter] = useState("All");

  // Profile Drawer state
  const [selectedCandidateForDrawer, setSelectedCandidateForDrawer] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Joining Modal state
  const [joiningCandidate, setJoiningCandidate] = useState(null);
  const [isJoiningModalOpen, setIsJoiningModalOpen] = useState(false);

  // Fetch live candidates from backend with fallback
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getRecruiterApplications({ status: "ACCEPTED", limit: 100 })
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
              id: item._id || item.id || `selected-${idx}`,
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
              selectedOn: item.updatedAt
                ? new Date(item.updatedAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : (item.selectedOn || "05 Oct 2026"),
              joiningDate: item.joiningDate || item.expectedJoiningDate || "",
              resume: candidateInfo.resume || item.resume || null,
              status: item.joiningStatus || (item.status && item.status !== "ACCEPTED" ? item.status : "Joining Pending"),
              joiningStatus: item.joiningStatus || (item.status && item.status !== "ACCEPTED" ? item.status : "Joining Pending"),
            };
          });
          setCandidates(mapped);
        } else {
          setCandidates(DEFAULT_SELECTED_CANDIDATES);
        }
      })
      .catch(() => {
        if (isMounted) setCandidates(DEFAULT_SELECTED_CANDIDATES);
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
      { id: "All", label: "Total Selected", value: total },
      { id: "Jobs", label: "Jobs", value: jobs },
      { id: "Internships", label: "Internships", value: internships },
    ];
  }, [candidates]);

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

  // Reset position if not available in filtered pool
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

  const handleJoiningClick = useCallback((candidate) => {
    setJoiningCandidate(candidate);
    setIsJoiningModalOpen(true);
  }, []);

  const handleConfirmJoining = useCallback((candidate, details) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === candidate.id || c.applicationId === candidate.applicationId
          ? {
              ...c,
              joiningStatus: details.joiningStatus,
              status: details.joiningStatus || c.status,
              joiningDate: details.joiningDate,
              workMode: details.workMode,
              notes: details.notes,
            }
          : c
      )
    );
    toast.success(`Status updated for ${candidate.name} to "${details.joiningStatus}"!`);
    setIsJoiningModalOpen(false);
  }, []);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Title & Subtitle */}
      <RecruiterPageHeader
        title="Selected Candidates"
        subtitle="Manage candidates selected for your jobs and internships."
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
        title="Selected Candidates"
        candidates={filteredCandidates}
        loading={loading}
        emptyMessage="No selected candidates found"
        emptySubtext="Try adjusting your filters or search query"
        dateLabel="SELECTED ON"
        dateKey="selectedOn"
        showStatus={true}
        onViewProfile={handleViewProfile}
        renderActions={(candidate) => (
          <div className="inline-flex items-center gap-1.5">
            
            <button
              type="button"
              onClick={() => handleJoiningClick(candidate)}
              className="h-7 px-2.5 text-xs font-medium text-blue-700 hover:bg-blue-100 bg-blue-50 rounded-md transition-all border border-blue-200/70 inline-flex items-center gap-1 cursor-pointer"
              title="Candidate Joining"
            >
              <UserCheck size={12} />
              <span>Update</span>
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
        onRejectCandidate={(c) => {
          setCandidates((prev) =>
            prev.filter((item) => item.id !== c.id && item.applicationId !== c.applicationId)
          );
          if (c.applicationId) {
            updateRecruiterApplicationStatus(c.applicationId, "REJECTED").catch(() => {});
          }
          toast.success(`${c.name} has been rejected`);
        }}
        onShortlistCandidate={(c) => {
          setCandidates((prev) =>
            prev.filter((item) => item.id !== c.id && item.applicationId !== c.applicationId)
          );
          if (c.applicationId) {
            updateRecruiterApplicationStatus(c.applicationId, "SHORTLISTED").catch(() => {});
          }
          toast.success(`${c.name} moved back to Shortlisted`);
        }}
      />

      {/* Candidate Joining Details Modal */}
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

export default Selected;