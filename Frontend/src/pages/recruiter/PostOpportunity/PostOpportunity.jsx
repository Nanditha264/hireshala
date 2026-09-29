import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import VerificationPending from "./VerificationPending";
import StatCards from "./StatCards";
import ListingsTable from "./ListingsTable";
import {
  getRecruiterDashboardStats,
  RecruiterDashboardStats,
  getRecruiterPostedJobs,
  deleteJob,
} from "../../../services/recuriter/recruiter-job";
import {
  getRecruiterPostedInternships,
  getRecruiterInternshipStats,
  deleteInternship,
} from "../../../services/recuriter/recruiter-internship";

import { isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

const STATUS_FILTER_MAP = {
  "Under Review": "UNDER_REVIEW",
  Onhold: "ON_HOLD",
  Accepted: "PUBLISHED",
  Published: "PUBLISHED",
  Draft: "DRAFT",
  Closed: "CLOSED",
  Rejected: "REJECTED",
};

const DISPLAY_STATUS_MAP = {
  PUBLISHED: "Accepted",
  ON_HOLD: "Onhold",
  REJECTED: "Rejected",
  DRAFT: "Draft",
  CLOSED: "Closed",
  UNDER_REVIEW: "Under Review",
};

const getActiveLabel = (isInternshipView, isAllView) => {
  if (isInternshipView) return "Active Internships";
  if (isAllView) return "Active Opportunities";
  return "Active Jobs";
};

const getClosedLabel = (isInternshipView, isAllView) => {
  if (isInternshipView) return "Internships Closed";
  if (isAllView) return "Closed Opportunities";
  return "Jobs Closed";
};

const formatListingItem = (item, isInternship) => {
  const rawDeadline =
    item.applicationDeadline ||
    item.applicationEndDate ||
    item.deadline;

  const isExpired = isDeadlineExpired(rawDeadline);

  const statusKey =
    isExpired || item.status === "CLOSED"
      ? "CLOSED"
      : item.status;

  return {
    id: item._id,
    _id: item._id,

    jobTitle: item.title,

    status:
      DISPLAY_STATUS_MAP[statusKey] ||
      (isExpired ? "Closed" : "Under Review"),

    rawStatus: statusKey,

    views: item.views || 0,

    datePosted: item.createdAt
      ? new Date(item.createdAt).toISOString().split("T")[0]
      : "N/A",

    rawJob: {
      ...item,
      status: statusKey,
    },

    isInternship,
  };
};

const processListingResult = (result) => {
  const d = result.res?.data?.data || result.res?.data || {};
  const items = d.jobs || d.internships || (Array.isArray(d) ? d : []);
  const isInternship = result.type === "internship";

  const count =
    d.pagination?.totalJobs ||
    d.pagination?.totalInternships ||
    d.totalJobs ||
    d.totalInternships ||
    d.total ||
    items.length;
  const pages = d.pagination?.totalPages || Math.ceil(count / 10) || 1;

  const formatted = items.map((item) => formatListingItem(item, isInternship));
  return { formatted, count, pages };
};

const PostOpportunity = ({ listType = "jobs" }) => {
  const isInternshipView = listType === "internships";
  const isAllView = listType === "all";

  const getInitialStats = useCallback(
    () => [
      {
        id: 1,
        label: "Total Listings",
        value: "00",
        icon: "briefcase",
        iconBackground: "bg-blue-50",
        iconColor: "text-blue-600",
      },
      {
        id: 2,
        label: getActiveLabel(isInternshipView, isAllView),
        value: "00",
        icon: "check",
        iconBackground: "bg-emerald-50",
        iconColor: "text-emerald-500",
      },
      {
        id: 3,
        label: "Under Review",
        value: "00",
        icon: "clock",
        iconBackground: "bg-amber-50",
        iconColor: "text-amber-500",
      },
      {
        id: 4,
        label: getClosedLabel(isInternshipView, isAllView),
        value: "00",
        icon: "close",
        iconBackground: "bg-red-50",
        iconColor: "text-red-500",
      },
    ],
    [isInternshipView, isAllView]
  );

  const [stats, setStats] = useState(getInitialStats);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });

  const fetchStats = useCallback(async () => {
    try {
      if (isAllView) {
        const [jobRes, internRes, recruiterRes] = await Promise.all([
          getRecruiterDashboardStats(),
          getRecruiterInternshipStats(),
          RecruiterDashboardStats(),
        ]);

        const jData = jobRes.data?.data || jobRes.data || {};
        const iData = internRes.data?.data || internRes.data || {};
        const rData = recruiterRes.data?.data || recruiterRes.data || {};

        const totalListings = rData.totalListings ?? ((jData.totalListings || 0) + (iData.totalListings || 0));
        const activeCount = (jData.activeJobs || 0) + (iData.activeInternships || 0);
        const underReviewCount = (jData.underReview || 0) + (iData.underReview || 0);
        const closedCount = (jData.closedJobs || 0) + (iData.closedInternships || 0);

        setStats([
          {
            id: 1,
            label: "Total Listings",
            value: String(totalListings).padStart(2, "0"),
            icon: "briefcase",
            iconBackground: "bg-blue-50",
            iconColor: "text-blue-600",
          },
          {
            id: 2,
            label: "Active Opportunities",
            value: String(activeCount).padStart(2, "0"),
            icon: "check",
            iconBackground: "bg-emerald-50",
            iconColor: "text-emerald-500",
          },
          {
            id: 3,
            label: "Under Review",
            value: String(underReviewCount).padStart(2, "0"),
            icon: "clock",
            iconBackground: "bg-amber-50",
            iconColor: "text-amber-500",
          },
          {
            id: 4,
            label: "Closed Opportunities",
            value: String(closedCount).padStart(2, "0"),
            icon: "close",
            iconBackground: "bg-red-50",
            iconColor: "text-red-500",
          },
        ]);
        return;
      }

      const res = isInternshipView
        ? await getRecruiterInternshipStats()
        : await getRecruiterDashboardStats();

      const d = res.data?.data || res.data || {};
      if (res.success && d) {
        const activeVal = isInternshipView
          ? (d.activeInternships ?? d.activeInternship ?? 0)
          : (d.activeJobs ?? 0);
        const closedVal = isInternshipView
          ? (d.closedInternships ?? 0)
          : (d.closedJobs || 0);

        setStats([
          {
            id: 1,
            label: "Total Listings",
            value: String(d.totalListings || d.totalInternships || d.totalJobs || d.total || 0).padStart(2, "0"),
            icon: "briefcase",
            iconBackground: "bg-blue-50",
            iconColor: "text-blue-600",
          },
          {
            id: 2,
            label: isInternshipView ? "Active Internships" : "Active Jobs",
            value: String(activeVal).padStart(2, "0"),
            icon: "check",
            iconBackground: "bg-emerald-50",
            iconColor: "text-emerald-500",
          },
          {
            id: 3,
            label: "Under Review",
            value: String(d.underReview || 0).padStart(2, "0"),
            icon: "clock",
            iconBackground: "bg-amber-50",
            iconColor: "text-amber-500",
          },
          {
            id: 4,
            label: isInternshipView ? "Internships Closed" : "Jobs Closed",
            value: String(closedVal).padStart(2, "0"),
            icon: "close",
            iconBackground: "bg-red-50",
            iconColor: "text-red-500",
          },
        ]);
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  }, [isAllView, isInternshipView]);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    const params = { page: currentPage, limit: 10 };

    if (statusFilter && statusFilter !== "All") {
      params.status = STATUS_FILTER_MAP[statusFilter] || statusFilter.toUpperCase();
    }

    try {
      const promises = [];
      if (listType === "all" || listType === "jobs") {
        promises.push(getRecruiterPostedJobs(params).then((res) => ({ type: "job", res })));
      }
      if (listType === "all" || listType === "internships") {
        promises.push(getRecruiterPostedInternships(params).then((res) => ({ type: "internship", res })));
      }

      const results = await Promise.all(promises);
      const combinedListings = [];
      let totalCount = 0;
      let totalPagesCount = 1;

      results.forEach((result) => {
        const { formatted, count, pages } = processListingResult(result);
        totalCount += count;
        totalPagesCount = Math.max(totalPagesCount, pages);
        combinedListings.push(...formatted);
      });

      setListings(combinedListings);
      setPagination({ total: totalCount, totalPages: totalPagesCount });
    } catch (err) {
      console.error("Error fetching recruiter listings:", err);
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, statusFilter, listType]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleDeleteJob = async (jobId, isInternshipItem) => {
    const isIntern = isInternshipItem || listType === "internships";
    let res = isIntern ? await deleteInternship(jobId) : await deleteJob(jobId);

    if (!res?.success) {
      res = isIntern ? await deleteJob(jobId) : await deleteInternship(jobId);
    }

    if (res?.success) {
      toast.success("Opportunity deleted successfully!");
      fetchStats();
      fetchJobs();
    } else {
      toast.error(res?.message || "Failed to delete item.");
    }
  };

  return (
    <main className="box-border min-h-screen w-full min-w-0 overflow-x-hidden bg-[#F4F6FC]">
      <div className="box-border flex min-w-0 w-full flex-col gap-6 px-0 py-4 sm:px-1 sm:py-6 md:px-2">
        <VerificationPending />
        <StatCards stats={stats} />
        <ListingsTable
          listings={listings}
          loading={loading}
          selectedStatus={statusFilter}
          onStatusChange={(newStatus) => {
            setStatusFilter(newStatus);
            setCurrentPage(1);
          }}
          currentPage={currentPage}
          totalPages={pagination.totalPages}
          totalListings={pagination.total}
          onPageChange={setCurrentPage}
          onDeleteJob={handleDeleteJob}
          onRefresh={fetchJobs}
          newOpportunityPath={listType === "internships" ? "/recruiter/post-internship" : "/recruiter/post-job"}
          listingDetailsPath={listType === "internships" ? "/recruiter/internships/details" : "/recruiter/jobs/details"}
        />
      </div>
    </main>
  );
};

export default PostOpportunity;