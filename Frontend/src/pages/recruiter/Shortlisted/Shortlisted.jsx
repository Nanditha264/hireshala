import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { DEFAULT_SHORTLISTED_CANDIDATES } from "./shortlistedMockData";
import { getRecruiterApplications } from "../../../services/recuriter/recruiter-candidate&interview";
import ShortlistedHeader from "./ShortlistedHeader";
import ShortlistedStats from "./ShortlistedStats";
import ShortlistedFilters from "./ShortlistedFilters";
import ShortlistedTable from "./ShortlistedTable";
import CandidateProfilePanel from "../Applications/CandidateProfilePanel";
import ScheduleInterviewCalendarModal from "../Applications/ScheduleInterviewCalendarModal";

const Shortlisted = () => {
  const [candidates, setCandidates] = useState(DEFAULT_SHORTLISTED_CANDIDATES);
  const [loading, setLoading] = useState(false);
  const [opportunityType, setOpportunityType] = useState("All");
  const [positionFilter, setPositionFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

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
              name: candidateInfo.fullName || candidateInfo.name || item.name || "Candidate",
              email: candidateInfo.email || item.email || "candidate@example.com",
              role: jobInfo.title || jobInfo.jobTitle || item.role || "Software Developer",
              department: jobInfo.department || item.department || "Engineering",
              type: isIntern ? "Internship" : "Job",
              experience: candidateInfo.experience || item.experience || "Fresher",
              skills: Array.isArray(candidateInfo.skills) ? candidateInfo.skills.join(", ") : (item.skills || "JavaScript, React, Node.js"),
              salary: jobInfo.package?.maxCTC ? `₹${jobInfo.package.minCTC || 4}–${jobInfo.package.maxCTC} LPA` : (item.salary || (isIntern ? "₹15,000" : "₹5–7 LPA")),
              salarySubtext: isIntern ? "Stipend / Month" : "Salary",
              shortlistedOn: item.updatedAt ? new Date(item.updatedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : (item.shortlistedOn || "04 Oct 2026"),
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

  // Selected candidate drawer / modal state
  const [selectedCandidateForDrawer, setSelectedCandidateForDrawer] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Interview Schedule modal state
  const [scheduleInterviewCandidate, setScheduleInterviewCandidate] = useState(null);
  const [isScheduleInterviewModalOpen, setIsScheduleInterviewModalOpen] = useState(false);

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
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase().trim();
        const matchesName = String(item.name || "").toLowerCase().includes(q);
        const matchesRole = String(item.role || "").toLowerCase().includes(q);
        const matchesEmail = String(item.email || "").toLowerCase().includes(q);
        const matchesSkills = String(item.skills || "").toLowerCase().includes(q);
        if (!matchesName && !matchesRole && !matchesEmail && !matchesSkills) {
          return false;
        }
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

  const handleScheduleInterview = useCallback((candidate) => {
    setScheduleInterviewCandidate(candidate);
    setIsScheduleInterviewModalOpen(true);
  }, []);

  const handleUpdateStatus = useCallback((candidate, backendStatus, displayLabel) => {
    setCandidates((prev) =>
      prev.map((c) =>
        (c.id === candidate.id || c.applicationId === candidate.applicationId)
          ? { ...c, status: displayLabel }
          : c
      )
    );
    try {
      toast.success(`Candidate ${candidate.name} marked as ${displayLabel}!`);
    } catch (e) {
      console.log(`Status updated to ${displayLabel}`);
    }
  }, []);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Page Title & Subtitle */}
      <ShortlistedHeader />

      {/* Top 3 Stat Cards */}
      <ShortlistedStats
        candidates={candidates}
        loading={loading}
        activeType={opportunityType}
        onTypeSelect={(type) => handleOpportunityChange(type)}
      />

      {/* Opportunity & Position Filters */}
      <ShortlistedFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        opportunityType={opportunityType}
        onOpportunityChange={handleOpportunityChange}
        position={positionFilter}
        onPositionChange={setPositionFilter}
        positionOptions={positionOptions}
      />

      {/* Table with 3-dot menu actions & pagination */}
      <ShortlistedTable
        candidates={filteredCandidates}
        loading={loading}
        onViewProfile={handleViewProfile}
        onScheduleInterview={handleScheduleInterview}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* Profile Drawer */}
      <CandidateProfilePanel
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedCandidateForDrawer(null);
        }}
        candidate={selectedCandidateForDrawer}
        onScheduleInterview={(cand) => {
          setIsDrawerOpen(false);
          handleScheduleInterview(cand);
        }}
        onUpdateStatus={(cand, statusVal, labelVal) => {
          handleUpdateStatus(cand, statusVal, labelVal);
        }}
      />

      {/* Schedule Interview Modal */}
      <ScheduleInterviewCalendarModal
        isOpen={isScheduleInterviewModalOpen}
        onClose={() => {
          setIsScheduleInterviewModalOpen(false);
          setScheduleInterviewCandidate(null);
        }}
        candidate={scheduleInterviewCandidate}
        onSuccess={() => {
          setIsScheduleInterviewModalOpen(false);
        }}
      />
    </div>
  );
};

export default Shortlisted;
