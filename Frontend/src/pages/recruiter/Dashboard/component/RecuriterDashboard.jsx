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

import DashboardHeader from "./DashboardHeader";
import VerificationBanner from "./VerificationBanner";
import DashboardStats from "./DashboardStats";
import FreePlanUsageCard from "./FreePlanUsageCard";
import RecentOpportunities from "./RecentOpportunities";
import ConfirmationModal from "./ConfirmationModal";
import usePostingQuota from "../../../../hooks/usePostingQuota";
import useProgramPricing from "../../../../hooks/useProgramPricing";

import {
  parseLocationString,
  parseFieldString,
  getItemTimestamp,
} from "./dashboardHelpers";

const RecuriterDashboard = () => {
  const navigate = useNavigate();
  const postingQuota = usePostingQuota();
  const { paidJobPost } = useProgramPricing();

  const dynamicPaidPrice = paidJobPost?.price
    ? `₹${Number(paidJobPost.price).toLocaleString("en-IN")}`
    : postingQuota.paidPrice || "₹2,999";

  // Opportunities are sourced from the backend only
  const [opportunities, setOpportunities] = useState([]);

  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [verificationProgress] = useState(70);

  const [stats, setStats] = useState({
    activeOpportunities: 0,
    totalApplications: 0,
    shortlisted: 0,
    selected: 0,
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

      const [jobsRes, internshipsRes, appStatsRes] = await Promise.allSettled([
        getRecruiterPostedJobs({ limit: 20 }),
        getRecruiterPostedInternships({ limit: 20 }),
        getRecruiterApplicationStats(),
      ]);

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

      const getOpportunityStatus = (item) => {
        const raw = String(item.status || "").toUpperCase();
        if (raw === "CLOSED" || raw === "EXPIRED") return "Closed";
        if (raw.includes("REVIEW")) return "Under Review";
        if (raw === "DRAFT") return "Draft";
        if (raw.includes("REJECT")) return "Rejected";
        return "Active";
      };

      const mappedJobs = jobsList.map((item) => {
        return {
          id: item._id || item.id,
          _id: item._id || item.id,
          title: parseFieldString(
            item.title || item.jobTitle,
            "Untitled Opportunity"
          ),
          type: "Job",
          status: getOpportunityStatus(item),
          rawStatus: String(item.status || "").toUpperCase(),
          department: parseFieldString(
            item.department || item.category,
            ""
          ),
          location: parseLocationString(item.location),
          workMode: parseFieldString(item.workMode || item.mode, "Hybrid"),
          applicationsCount:
            item.applicationsCount ??
            item.applicationCount ??
            item.applicantsCount ??
            item.totalApplicants ??
            0,
          isInternship: false,
          plan: item.plan || item.postingPlan,
          isPaid: Boolean(item.isPaid),
          rawItem: item,
          createdAt: item.createdAt || item.datePosted || item.updatedAt,
        };
      });

      const mappedInternships = internList.map((item) => {
        return {
          id: item._id || item.id,
          _id: item._id || item.id,
          title: parseFieldString(
            item.title || item.roleTitle,
            "Untitled Opportunity"
          ),
          type: "Internship",
          status: getOpportunityStatus(item),
          rawStatus: String(item.status || "").toUpperCase(),
          department: parseFieldString(
            item.department || item.category,
            ""
          ),
          location: parseLocationString(item.location),
          workMode: parseFieldString(item.workMode || item.mode, "Remote"),
          applicationsCount:
            item.applicationsCount ??
            item.applicationCount ??
            item.applicantsCount ??
            item.totalApplicants ??
            0,
          isInternship: true,
          plan: item.plan || item.postingPlan,
          isPaid: Boolean(item.isPaid),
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

      // Close/delete status is read from the backend payload only (no local shadow state)
      const processedOpportunities = combined;

      setOpportunities(processedOpportunities);

      const activeCount = processedOpportunities.filter(
        (o) => String(o.status || "").toLowerCase() === "active"
      ).length;

      const totalApps =
        appStatsData?.totalApplicant ??
        appStatsData?.totalApplicants ??
        appStatsData?.totalApplications ??
        processedOpportunities.reduce(
          (acc, curr) => acc + (curr.applicationsCount || 0),
          0
        );

      const shortlistedCount =
        appStatsData?.shortlisted ??
        appStatsData?.shortlistedApplicants ??
        0;

      const selectedCount =
        appStatsData?.selected ??
        appStatsData?.hired ??
        appStatsData?.interview ??
        0;

      setStats({
        activeOpportunities: activeCount,
        totalApplications: totalApps,
        shortlisted: shortlistedCount,
        selected: selectedCount,
      });

      if (isManual) {
        toast.success("Dashboard data updated");
      }
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      setOpportunities([]);
      setStats({
        activeOpportunities: 0,
        totalApplications: 0,
        shortlisted: 0,
        selected: 0,
      });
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
      if (item?.id || item?._id) {
        navigate(`/recruiter/applications?jobId=${item.id || item._id}`);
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
        if (!targetId) {
          toast.error("Cannot close this opportunity: missing listing ID.");
          setActiveModal(null);
          setIsModalLoading(false);
          return;
        }
        let res;
        if (item.isInternship) {
          res = await updateInternship(targetId, { status: "CLOSED" });
          if (!res?.success) res = await updateInternship(targetId, { status: "EXPIRED" });
        } else {
          res = await updateJob(targetId, { status: "CLOSED" });
          if (!res?.success) res = await updateJob(targetId, { status: "EXPIRED" });
        }

        if (!res?.success) {
          toast.error(res?.message || "Failed to close opportunity");
          setActiveModal(null);
          setIsModalLoading(false);
          return;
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
        if (!targetId) {
          toast.error("Cannot reopen this opportunity: missing listing ID.");
          setActiveModal(null);
          setIsModalLoading(false);
          return;
        }
        let res;
        if (item.isInternship) {
          res = await updateInternship(targetId, { status: "PUBLISHED" });
          if (!res?.success) res = await updateInternship(targetId, { status: "ACTIVE" });
        } else {
          res = await updateJob(targetId, { status: "PUBLISHED" });
          if (!res?.success) res = await updateJob(targetId, { status: "ACTIVE" });
        }

        if (!res?.success) {
          toast.error(res?.message || "Failed to reopen opportunity");
          setActiveModal(null);
          setIsModalLoading(false);
          return;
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
        if (!targetId) {
          toast.error("Cannot delete this opportunity: missing listing ID.");
          setActiveModal(null);
          setIsModalLoading(false);
          return;
        }
        let res;
        if (item.isInternship) {
          res = await deleteInternship(targetId);
          if (!res?.success) res = await deleteJob(targetId);
        } else {
          res = await deleteJob(targetId);
          if (!res?.success) res = await deleteInternship(targetId);
        }

        if (!res?.success) {
          toast.error(res?.message || "Failed to delete opportunity");
          setActiveModal(null);
          setIsModalLoading(false);
          return;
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

      {/* 2. Enterprise Verification Banner */}
      <VerificationBanner progress={verificationProgress} />

      {/* 3. Top 4 Stats Cards */}
      <DashboardStats stats={stats} loading={loading} />

      {/* 4. Free Plan Monthly Usage Banner */}
      <FreePlanUsageCard
        used={postingQuota.used}
        total={postingQuota.total}
        paidPrice={dynamicPaidPrice}
        onPaidPostClick={() => navigate("/recruiter/post-job", { state: { plan: "starter" } })}
      />

      {/* 5. Recent Jobs & Internships List (Full Width Clean Layout) */}
      <div id="recent-opportunities-section">
        <RecentOpportunities
          opportunities={opportunities}
          loading={loading}
          onApplications={handleApplicationsClick}
          onClose={handleOpenClose}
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
