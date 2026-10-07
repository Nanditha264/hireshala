import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { DEFAULT_SELECTED_CANDIDATES } from "./selectedMockData";
import { getRecruiterApplications } from "../../../services/recuriter/recruiter-candidate&interview";
import SelectedHeader from "./SelectedHeader";
import SelectedStats from "./SelectedStats";
import SelectedFilters from "./SelectedFilters";
import SelectedTable from "./SelectedTable";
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
              name: candidateInfo.fullName || candidateInfo.name || item.name || "Candidate",
              email: candidateInfo.email || item.email || "candidate@example.com",
              role: jobInfo.title || jobInfo.jobTitle || item.role || "Software Developer",
              department: jobInfo.department || item.department || "Engineering",
              type: isIntern ? "Internship" : "Job",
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
              status: "Selected",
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

  // Dynamic position options list filtered by selected opportunity type
  const positionOptions = useMemo(() => {
    let pool = candidates;
    if (opportunityType !== "All") {
      const targetType = opportunityType === "Jobs" ? "job" : "internship";
      pool = candidates.filter(
        (c) => (c.type || "").toLowerCase() === targetType
      );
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
        const targetType = opportunityType === "Jobs" ? "job" : "internship";
        if (itemType !== targetType) return false;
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
    toast.success(`Joining confirmed for ${candidate.name} on ${details.joiningDate}!`);
    setIsJoiningModalOpen(false);
  }, []);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Title & Subtitle */}
      <SelectedHeader />

      {/* Top 3 Stat Cards */}
      <SelectedStats
        candidates={candidates}
        loading={loading}
        activeType={opportunityType}
        onTypeSelect={(type) => handleOpportunityChange(type)}
      />

      {/* Opportunity & Position Filters */}
      <SelectedFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        opportunityType={opportunityType}
        onOpportunityChange={handleOpportunityChange}
        position={positionFilter}
        onPositionChange={setPositionFilter}
        positionOptions={positionOptions}
      />

      {/* Table with View, Joining action buttons */}
      <SelectedTable
        candidates={filteredCandidates}
        loading={loading}
        onViewProfile={handleViewProfile}
        onJoiningClick={handleJoiningClick}
      />

      {/* Profile Drawer */}
      <CandidateProfilePanel
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedCandidateForDrawer(null);
        }}
        candidate={selectedCandidateForDrawer}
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