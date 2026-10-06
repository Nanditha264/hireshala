import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { DEFAULT_SHORTLISTED_CANDIDATES } from "./shortlistedMockData";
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

  // Filter candidates by Opportunity (Jobs/Internships) and Position
  const filteredCandidates = useMemo(() => {
    return candidates.filter((item) => {
      // 1. Filter by Opportunity Type
      if (opportunityType !== "All") {
        const itemType = (item.type || "").toLowerCase();
        const targetType = opportunityType === "Jobs" ? "job" : "internship";
        if (itemType !== targetType) return false;
      }

      // 2. Filter by Position
      if (positionFilter !== "All") {
        if (item.role !== positionFilter) return false;
      }

      return true;
    });
  }, [candidates, opportunityType, positionFilter]);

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
      <ShortlistedStats candidates={candidates} loading={loading} />

      {/* Opportunity & Position Filters */}
      <ShortlistedFilters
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
