import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getRecruiterPostedJobs,
  updateJob,
  deleteJob,
} from "../../../../services/recuriter/recruiter-job";
import {
  getRecruiterPostedInternships,
  updateInternship,
  deleteInternship,
} from "../../../../services/recuriter/recruiter-internship";
import { getRecruiterApplicationStats } from "../../../../services/recuriter/recruiter-candidate&interview";
import { recruiterProfile } from "../../../../services/recuriter/recruiter-profile";

import DashboardHeader from "./DashboardHeader";
import VerificationBanner from "./VerificationBanner";
import DashboardStats from "./DashboardStats";
import FreePlanUsageCard from "./FreePlanUsageCard";
import RecentOpportunities from "./RecentOpportunities";
import ConfirmationModal from "./ConfirmationModal";
import usePostingQuota from "../../../../hooks/usePostingQuota";

import {
  getStoredClosedIds,
  getStoredDeletedIds,
  addStoredClosedId,
  removeStoredClosedId,
  addStoredDeletedId,
  parseLocationString,
  parseFieldString,
  getItemTimestamp,
  DEFAULT_OPPORTUNITIES,
} from "./dashboardHelpers";

const RecuriterDashboard = () => {
  const navigate = useNavigate();
  const postingQuota = usePostingQuota();

  // State with initial localStorage persistent state
  const [opportunities, setOpportunities] = useState(() => {
    const deletedIds = getStoredDeletedIds();
    const closedIds = getStoredClosedIds();
    return DEFAULT_OPPORTUNITIES
      .filter(
        (item) => !deletedIds.includes(item.id) && !deletedIds.includes(item._id)
      )
      .map((item) => {
        if (closedIds.includes(item.id) || closedIds.includes(item._id)) {
          return { ...item, status: "Closed" };
        }
        return item;
      });
  });

  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [verificationProgress] = useState(70);
  const [accountStatus, setAccountStatus] = useState(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const recruiterData = JSON.parse(
        localStorage.getItem("recruiterProfileData") || "{}"
      );
      const signupInfo = JSON.parse(
        localStorage.getItem("recruiter-signup-info") || "{}"
      );
      return (
        user?.accountStatus ||
        user?.status ||
        recruiterData?.accountStatus ||
        recruiterData?.status ||
        signupInfo?.accountStatus ||
        "PENDING"
      );
    } catch {
      return "PENDING";
    }
  });

  const [stats, setStats] = useState(() => {
    const closedIds = getStoredClosedIds();
    const deletedIds = getStoredDeletedIds();
    const activeInit = DEFAULT_OPPORTUNITIES.filter(
      (item) =>
        !deletedIds.includes(item.id) &&
        !deletedIds.includes(item._id) &&
        !closedIds.includes(item.id) &&
        !closedIds.includes(item._id)
    ).length;

    return {
      activeOpportunities: activeInit,
      totalApplications: 3,
      shortlisted: 1,
      selected: 1,
    };
  });

  // Dynamic Unified Modal State: { type: 'edit' | 'close' | 'reopen' | 'delete', item }
  const [activeModal, setActiveModal] = useState(null);
  const [isModalLoading, setIsModalLoading] = useState(false);

  // Fetch real recruiter data
  const fetchDashboardData = useCallback(async (isManual = false) => {
    try {
      if (isManual) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }

      const [jobsRes, internshipsRes, appStatsRes, profileRes] = await Promise.allSettled([
        getRecruiterPostedJobs({ limit: 20 }),
        getRecruiterPostedInternships({ limit: 20 }),
        getRecruiterApplicationStats(),
        recruiterProfile(),
      ]);

      if (profileRes.status === "fulfilled" && profileRes.value?.success) {
        const pData = profileRes.value.data?.data || profileRes.value.data || {};
        const liveStatus = pData.accountStatus || pData.status || pData.verificationStatus;
        if (liveStatus) {
          setAccountStatus(liveStatus);
        }
      }

      let jobsList = [];
      if (jobsRes.status === "fulfilled" && jobsRes.value?.success) {
        const jData = jobsRes.value.data?.data || jobsRes.value.data || {};
        jobsList = Array.isArray(jData.jobs)
          ? jData.jobs
          : Array.isArray(jData)
            ? jData
            : [];
      }

      let internList = [];
      if (internshipsRes.status === "fulfilled" && internshipsRes.value?.success) {
        const iData =
          internshipsRes.value.data?.data || internshipsRes.value.data || {};
        internList = Array.isArray(iData.internships)
          ? iData.internships
          : Array.isArray(iData)
            ? iData
            : [];
      }

      const mappedJobs = jobsList.map((item) => {
        const isClosed =
          String(item.status || "").toUpperCase() === "CLOSED" ||
          String(item.status || "").toUpperCase() === "EXPIRED";
        return {
          id: item._id || item.id,
          _id: item._id || item.id,
          title: parseFieldString(
            item.title || item.jobTitle,
            "Software Developer"
          ),
          type: "Job",
          status: isClosed ? "Closed" : "Active",
          department: parseFieldString(
            item.department || item.category,
            "Engineering"
          ),
          location: parseLocationString(item.location),
          workMode: parseFieldString(item.workMode || item.mode, "Hybrid"),
          applicationsCount:
            item.applicationsCount ??
            item.applicantsCount ??
            item.totalApplicants ??
            0,
          isInternship: false,
          rawItem: item,
          createdAt: item.createdAt || item.datePosted || item.updatedAt,
        };
      });

      const mappedInternships = internList.map((item) => {
        const isClosed =
          String(item.status || "").toUpperCase() === "CLOSED" ||
          String(item.status || "").toUpperCase() === "EXPIRED";
        return {
          id: item._id || item.id,
          _id: item._id || item.id,
          title: parseFieldString(
            item.title || item.roleTitle,
            "Marketing Intern"
          ),
          type: "Internship",
          status: isClosed ? "Closed" : "Active",
          department: parseFieldString(
            item.department || item.category,
            "Marketing"
          ),
          location: parseLocationString(item.location),
          workMode: parseFieldString(item.workMode || item.mode, "Remote"),
          applicationsCount:
            item.applicationsCount ??
            item.applicantsCount ??
            item.totalApplicants ??
            0,
          isInternship: true,
          rawItem: item,
          createdAt: item.createdAt || item.datePosted || item.updatedAt,
        };
      });

      const combined = [...mappedJobs, ...mappedInternships].sort(
        (a, b) => getItemTimestamp(b) - getItemTimestamp(a)
      );

      let appStatsData = null;
      if (appStatsRes.status === "fulfilled" && appStatsRes.value?.success) {
        appStatsData =
          appStatsRes.value.data?.data || appStatsRes.value.data || {};
      }

      const closedIds = getStoredClosedIds();
      const deletedIds = getStoredDeletedIds();
      const baseList = combined.length > 0 ? combined : DEFAULT_OPPORTUNITIES;

      // Apply persistent local storage filtering & statuses, sorted newest first
      const processedOpportunities = baseList
        .filter(
          (item) =>
            !deletedIds.includes(item.id) &&
            (!item._id || !deletedIds.includes(item._id))
        )
        .map((item) => {
          const isClosedStored =
            closedIds.includes(item.id) ||
            (item._id && closedIds.includes(item._id));
          if (isClosedStored) {
            return { ...item, status: "Closed" };
          }
          return item;
        })
        .sort((a, b) => getItemTimestamp(b) - getItemTimestamp(a));

      setOpportunities(processedOpportunities);

      const activeCount = processedOpportunities.filter(
        (o) => String(o.status || "").toLowerCase() === "active"
      ).length;

      const totalApps =
        appStatsData?.totalApplicant ??
        appStatsData?.totalApplicants ??
        appStatsData?.totalApplications ??
        (processedOpportunities.length > 0
          ? processedOpportunities.reduce(
              (acc, curr) => acc + (curr.applicationsCount || 0),
              0
            )
          : 3);

      const shortlistedCount =
        appStatsData?.shortlisted ??
        appStatsData?.shortlistedApplicants ??
        1;

      const selectedCount =
        appStatsData?.selected ??
        appStatsData?.hired ??
        appStatsData?.interview ??
        1;

      setStats({
        activeOpportunities: activeCount,
        totalApplications: totalApps || 3,
        shortlisted: shortlistedCount || 1,
        selected: selectedCount || 1,
      });

      if (isManual) {
        toast.success("Dashboard data updated");
      }
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      const closedIds = getStoredClosedIds();
      const deletedIds = getStoredDeletedIds();
      const fallback = DEFAULT_OPPORTUNITIES
        .filter((item) => !deletedIds.includes(item.id))
        .map((item) =>
          closedIds.includes(item.id) ? { ...item, status: "Closed" } : item
        );
      setOpportunities(fallback);
      if (isManual) {
        toast.error("Failed to refresh data");
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData(false);
  }, [fetchDashboardData]);

  // Handlers
  const handleApplicationsClick = useCallback(
    (item) => {
      if (item.title) {
        navigate(`/recruiter/applications?job=${encodeURIComponent(item.title)}`);
      } else {
        navigate("/recruiter/applications");
      }
    },
    [navigate]
  );

  // Dynamic Modal Trigger Handlers
  const handleOpenEdit = useCallback((item) => {
    setActiveModal({ type: "edit", item });
  }, []);

  const handleOpenClose = useCallback((item) => {
    setActiveModal({ type: "close", item });
  }, []);

  const handleOpenReopen = useCallback((item) => {
    setActiveModal({ type: "reopen", item });
  }, []);

  const handleOpenDelete = useCallback((item) => {
    setActiveModal({ type: "delete", item });
  }, []);

  // Unified Modal Confirm Execution
  const handleModalConfirm = useCallback(async () => {
    if (!activeModal?.item) return;
    const { type, item } = activeModal;
    const targetId = item._id || item.id;
    const rawData = item.rawItem || item;

    if (type === "edit") {
      setActiveModal(null);
      if (item.isInternship) {
        navigate("/recruiter/post-internship", { state: { editItem: rawData } });
      } else {
        navigate("/recruiter/post-job", { state: { editItem: rawData } });
      }
      return;
    }

    setIsModalLoading(true);

    try {
      if (type === "close") {
        addStoredClosedId(item.id);
        if (item._id) addStoredClosedId(item._id);

        if (item.isInternship) {
          if (targetId && !String(targetId).startsWith("default-")) {
            let res = await updateInternship(targetId, { status: "EXPIRED" });
            if (!res?.success) await updateInternship(targetId, { status: "CLOSED" });
          }
        } else {
          if (targetId && !String(targetId).startsWith("default-")) {
            let res = await updateJob(targetId, { status: "EXPIRED" });
            if (!res?.success) await updateJob(targetId, { status: "CLOSED" });
          }
        }

        setOpportunities((prev) =>
          prev.map((o) =>
            o.id === item.id || (o._id && o._id === targetId)
              ? { ...o, status: "Closed" }
              : o
          )
        );

        setStats((prev) => ({
          ...prev,
          activeOpportunities: Math.max(0, prev.activeOpportunities - 1),
        }));

        toast.success("Opportunity closed successfully");
      } else if (type === "reopen") {
        removeStoredClosedId(item.id);
        if (item._id) removeStoredClosedId(item._id);

        if (item.isInternship) {
          if (targetId && !String(targetId).startsWith("default-")) {
            let res = await updateInternship(targetId, { status: "PUBLISHED" });
            if (!res?.success) await updateInternship(targetId, { status: "ACTIVE" });
          }
        } else {
          if (targetId && !String(targetId).startsWith("default-")) {
            let res = await updateJob(targetId, { status: "PUBLISHED" });
            if (!res?.success) await updateJob(targetId, { status: "ACTIVE" });
          }
        }

        setOpportunities((prev) =>
          prev.map((o) =>
            o.id === item.id || (o._id && o._id === targetId)
              ? { ...o, status: "Active" }
              : o
          )
        );

        setStats((prev) => ({
          ...prev,
          activeOpportunities: prev.activeOpportunities + 1,
        }));

        toast.success("Opportunity reopened successfully");
      } else if (type === "delete") {
        addStoredDeletedId(item.id);
        if (item._id) addStoredDeletedId(item._id);

        if (item.isInternship) {
          if (targetId && !String(targetId).startsWith("default-")) {
            let res = await deleteInternship(targetId);
            if (!res?.success) await deleteJob(targetId);
          }
        } else {
          if (targetId && !String(targetId).startsWith("default-")) {
            let res = await deleteJob(targetId);
            if (!res?.success) await deleteInternship(targetId);
          }
        }

        const wasActive =
          String(item.status || "").toLowerCase() === "active";

        setOpportunities((prev) =>
          prev.filter(
            (o) => o.id !== item.id && (!targetId || o._id !== targetId)
          )
        );

        if (wasActive) {
          setStats((prev) => ({
            ...prev,
            activeOpportunities: Math.max(0, prev.activeOpportunities - 1),
          }));
        }

        toast.success("Opportunity deleted successfully");
      }

      setActiveModal(null);
    } catch (err) {
      console.error(`Error performing ${type} action:`, err);
      toast.error(`Failed to ${type} opportunity`);
    } finally {
      setIsModalLoading(false);
    }
  }, [activeModal, navigate]);

  return (
    <div className="flex flex-col gap-4 sm:gap-6 w-full max-w-7xl mx-auto pb-8 sm:pb-12">
      {/* 1. Header with Live Refresh */}
      <DashboardHeader
        onRefresh={() => fetchDashboardData(true)}
        isRefreshing={isRefreshing}
      />

      {/* 2. Enterprise Verification Banner (Automatically hidden if accountStatus is ACTIVE) */}
      <VerificationBanner
        progress={verificationProgress}
        accountStatus={accountStatus}
      />

      {/* 3. Top 4 Stats Cards */}
      <DashboardStats stats={stats} loading={loading} />

      {/* 4. Free Plan Monthly Usage Banner */}
      <FreePlanUsageCard
        used={postingQuota.used}
        total={postingQuota.total}
        paidPrice={postingQuota.paidPrice}
      />

      {/* 5. Recent Jobs & Internships List (Full Width Clean Layout) */}
      <div id="recent-opportunities-section">
        <RecentOpportunities
          opportunities={opportunities}
          loading={loading}
          onApplications={handleApplicationsClick}
          onEdit={handleOpenEdit}
          onClose={handleOpenClose}
          onReopen={handleOpenReopen}
          onDelete={handleOpenDelete}
        />
      </div>

      {/* 5. Fully Dynamic Reusable Confirmation Modal */}
      <ConfirmationModal
        isOpen={Boolean(activeModal)}
        type={activeModal?.type}
        itemName={parseFieldString(activeModal?.item?.title, "Opportunity")}
        isLoading={isModalLoading}
        onClose={() => !isModalLoading && setActiveModal(null)}
        onConfirm={handleModalConfirm}
      />
    </div>
  );
};

export default RecuriterDashboard;
