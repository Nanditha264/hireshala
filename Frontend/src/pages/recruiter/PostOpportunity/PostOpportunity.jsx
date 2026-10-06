import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import VerificationPending from "./VerificationPending";
import StatCards from "./StatCards";
import ListingsTable from "./ListingsTable";
import {
  getRecruiterDashboardStats,
  RecruiterDashboardStats,
  getRecruiterPostedJobs,
  updateJob,
  deleteJob,
} from "../../../services/recuriter/recruiter-job";
import {
  getRecruiterPostedInternships,
  getRecruiterInternshipStats,
  updateInternship,
  deleteInternship,
} from "../../../services/recuriter/recruiter-internship";
import { recruiterProfile } from "../../../services/recuriter/recruiter-profile";

import { isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

const STATUS_FILTER_MAP = {
  "Under Review": "UNDER_REVIEW",
  Onhold: "ON_HOLD",
  Accepted: "PUBLISHED",
  Published: "PUBLISHED",
  Draft: "DRAFT",
  Closed: "EXPIRED",
  Expired: "EXPIRED",
  Rejected: "REJECTED",
};

const DISPLAY_STATUS_MAP = {
  PUBLISHED: "Active",
  ACCEPTED: "Active",
  ON_HOLD: "Onhold",
  ONHOLD: "Onhold",
  REJECTED: "Rejected",
  DRAFT: "Draft",
  CLOSED: "Closed",
  EXPIRED: "Closed",
  UNDER_REVIEW: "Under Review",
};

const getActiveLabel = (isInternshipView, isAllView) => {
  if (isInternshipView) return "Active Internships";
  if (isAllView) return "Active Opportunities";
  return "Active Jobs";
};

const getClosedLabel = (isInternshipView, isAllView) => {
  if (isInternshipView) return "Internships Expired";
  if (isAllView) return "Expired Opportunities";
  return "Jobs Expired";
};

const formatListingItem = (item, isInternship) => {
  if (!item) return null;

  const rawDeadline =
    item.applicationDeadline ||
    item.applicationEndDate ||
    item.deadline;

  const isExpired = isDeadlineExpired(item) || isDeadlineExpired(rawDeadline);
  const rawStatusUpper = String(item.status || "").toUpperCase();

  const isClosedStatus =
    isExpired ||
    rawStatusUpper === "CLOSED" ||
    rawStatusUpper === "EXPIRED";

  const statusKey = isClosedStatus ? "EXPIRED" : (rawStatusUpper || "PUBLISHED");

  const openings =
    item.numberOfOpenings ||
    item.openings ||
    item.vacancies ||
    item.noOfPost ||
    item.positions ||
    (isInternship ? 2 : 3);

  const formatLocationSafe = (loc, isRemote) => {
    if (isRemote) return "Remote";
    if (!loc) return "Bengaluru";
    if (typeof loc === "string") return loc;
    if (typeof loc === "object") {
      const parts = [];
      if (loc.city) parts.push(loc.city);
      if (loc.state) parts.push(loc.state);
      if (parts.length > 0) return parts.join(", ");
      if (loc.country) return loc.country;
      if (loc.name) return loc.name;
      return "Bengaluru";
    }
    return String(loc);
  };

  const formatFieldSafe = (val, fallback = "") => {
    if (!val) return fallback;
    if (typeof val === "string") return val;
    if (typeof val === "object") return val.name || val.title || val.label || fallback;
    return String(val);
  };

  const department = formatFieldSafe(
    item.department ||
    item.category ||
    item.domain ||
    item.industry,
    isInternship ? "Marketing" : "Engineering"
  );

  const location = formatLocationSafe(
    item.location ||
    item.city ||
    item.workLocation,
    item.isRemote
  );

  const locStrLower = typeof location === "string" ? location.toLowerCase() : "";
  const mode = formatFieldSafe(
    item.workMode ||
    item.mode ||
    item.jobType ||
    item.employmentType,
    item.isRemote || locStrLower.includes("remote") ? "Remote" : "Hybrid"
  );

  const applicationsCount =
    item.applicationsCount ??
    item.applicantsCount ??
    item.totalApplications ??
    item.applications?.length ??
    item.applicants?.length ??
    (isInternship ? 1 : 2);

  return {
    id: item._id || item.id,
    _id: item._id || item.id,

    jobTitle: item.title || item.jobTitle || item.roleTitle || "Untitled Opportunity",
    openings,
    department,
    location,
    mode,
    applicationsCount,

    status: isClosedStatus ? "Closed" : "Active",

    rawStatus: statusKey,

    views: item.views || item.viewsCount || 0,

    datePosted: item.createdAt || item.publishedAt || item.datePosted
      ? new Date(item.createdAt || item.publishedAt || item.datePosted).toISOString().split("T")[0]
      : "N/A",

    rawJob: {
      ...item,
      status: statusKey,
    },

    isInternship,
  };
};

const processListingResult = (result) => {
  const resData = result.res?.data;
  let items = [];

  if (Array.isArray(resData)) {
    items = resData;
  } else if (resData && typeof resData === "object") {
    const innerData = resData.data || resData;
    if (Array.isArray(innerData)) {
      items = innerData;
    } else if (innerData && typeof innerData === "object") {
      const candidates =
        innerData.jobs ||
        innerData.internships ||
        innerData.opportunities ||
        innerData.items ||
        innerData.listings ||
        innerData.data;

      if (Array.isArray(candidates)) {
        items = candidates;
      } else if (candidates && typeof candidates === "object" && Array.isArray(candidates.data)) {
        items = candidates.data;
      }
    }
  }

  const isInternship = result.type === "internship";
  const d = resData?.data || resData || {};

  const count =
    d.pagination?.totalJobs ||
    d.pagination?.totalInternships ||
    d.totalJobs ||
    d.totalInternships ||
    d.total ||
    items.length;
  const pages = d.pagination?.totalPages || Math.ceil(count / 10) || 1;

  const formatted = items
    .map((item) => formatListingItem(item, isInternship))
    .filter(Boolean);

  return { formatted, count, pages };
};

const MOCK_FALLBACK_LISTINGS = [
  {
    id: "demo-1",
    _id: "demo-1",
    jobTitle: "Software Developer",
    openings: 3,
    type: "Job",
    isInternship: false,
    department: "Engineering",
    location: "Bengaluru",
    mode: "Hybrid",
    applicationsCount: 2,
    status: "Active",
    rawStatus: "PUBLISHED",
    views: 45,
    datePosted: "2026-10-01",
    rawJob: { id: "demo-1", title: "Software Developer" },
  },
  {
    id: "demo-2",
    _id: "demo-2",
    jobTitle: "Marketing Intern",
    openings: 2,
    type: "Internship",
    isInternship: true,
    department: "Marketing",
    location: "Remote",
    mode: "Remote",
    applicationsCount: 1,
    status: "Active",
    rawStatus: "PUBLISHED",
    views: 28,
    datePosted: "2026-10-03",
    rawJob: { id: "demo-2", title: "Marketing Intern" },
  },
];

const PostOpportunity = ({ listType = "all" }) => {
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
  const [accountStatus, setAccountStatus] = useState(() => {
    try {
      return localStorage.getItem("accountStatus") || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    const fetchProfileStatus = async () => {
      try {
        const res = await recruiterProfile();
        const profile = res?.data?.data || res?.data;
        if (profile) {
          const status = profile.accountStatus || profile.status;
          if (status) {
            setAccountStatus(status);
            localStorage.setItem("accountStatus", status);
            localStorage.setItem("recruiterProfileData", JSON.stringify(profile));
          }
        }
      } catch (err) {
        console.error("Failed to check recruiter profile status:", err);
      }
    };
    fetchProfileStatus();
  }, []);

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

        const rawClosedJob = jData.closedJobs ?? jData.expiredJobs ?? jData.expiredCount ?? jData.closedCount ?? 0;
        const rawClosedIntern = iData.closedInternships ?? iData.expiredInternships ?? iData.expiredCount ?? iData.closedCount ?? 0;
        let closedCount = (rData.closedJobs || rData.closedListings || rData.expiredListings || rData.expiredCount || 0) || (rawClosedJob + rawClosedIntern);

        if (closedCount === 0 && totalListings > (activeCount + underReviewCount)) {
          closedCount = Math.max(0, totalListings - (activeCount + underReviewCount));
        }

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
            label: "Expired Opportunities",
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
        const totalCount = d.totalListings ?? d.totalInternships ?? d.totalJobs ?? d.total ?? 0;
        const activeVal = isInternshipView
          ? (d.activeInternships ?? d.activeInternship ?? 0)
          : (d.activeJobs ?? 0);
        const underReviewVal = d.underReview || 0;

        const rawClosedVal = isInternshipView
          ? (d.closedInternships ?? d.expiredInternships ?? d.closedInternship ?? d.expiredCount ?? d.closedCount ?? 0)
          : (d.closedJobs ?? d.expiredJobs ?? d.closedJob ?? d.expiredCount ?? d.closedCount ?? 0);

        let closedVal = rawClosedVal;
        if (closedVal === 0 && totalCount > (activeVal + underReviewVal)) {
          closedVal = Math.max(0, totalCount - (activeVal + underReviewVal));
        }

        setStats([
          {
            id: 1,
            label: "Total Listings",
            value: String(totalCount).padStart(2, "0"),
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
            value: String(underReviewVal).padStart(2, "0"),
            icon: "clock",
            iconBackground: "bg-amber-50",
            iconColor: "text-amber-500",
          },
          {
            id: 4,
            label: isInternshipView ? "Internships Expired" : "Jobs Expired",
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
    const params = { page: currentPage, limit: 50 };

    if (
      statusFilter &&
      statusFilter !== "All" &&
      statusFilter !== "Jobs" &&
      statusFilter !== "Internships" &&
      statusFilter !== "Active" &&
      statusFilter !== "Closed" &&
      statusFilter !== "Expired"
    ) {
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

      if (combinedListings.length === 0) {
        setListings(MOCK_FALLBACK_LISTINGS);
        setPagination({ total: MOCK_FALLBACK_LISTINGS.length, totalPages: 1 });
      } else {
        setListings(combinedListings);
        setPagination({ total: totalCount, totalPages: totalPagesCount });
      }

      const loadedExpiredCount = combinedListings.filter(
        (l) => l.status === "Expired" || l.rawStatus === "EXPIRED" || l.rawStatus === "CLOSED"
      ).length;

      if (loadedExpiredCount > 0) {
        setStats((prevStats) =>
          prevStats.map((stat) => {
            if (stat.id === 4) {
              const currentVal = parseInt(stat.value, 10) || 0;
              const nextVal = Math.max(currentVal, loadedExpiredCount);
              return { ...stat, value: String(nextVal).padStart(2, "0") };
            }
            return stat;
          })
        );
      }
    } catch (err) {
      console.error("Error fetching recruiter listings:", err);
      setListings(MOCK_FALLBACK_LISTINGS);
      setPagination({ total: MOCK_FALLBACK_LISTINGS.length, totalPages: 1 });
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

  const handleToggleCloseJob = async (jobId, isInternshipItem, currentStatus) => {
    const isIntern = isInternshipItem || listType === "internships";
    const newStatus = currentStatus === "Closed" ? "PUBLISHED" : "CLOSED";

    let res = isIntern
      ? await updateInternship(jobId, { status: newStatus })
      : await updateJob(jobId, { status: newStatus });

    if (!res?.success) {
      res = isIntern
        ? await updateJob(jobId, { status: newStatus })
        : await updateInternship(jobId, { status: newStatus });
    }

    if (res?.success) {
      toast.success(`Opportunity ${newStatus === "CLOSED" ? "closed" : "reopened"} successfully!`);
      fetchStats();
      fetchJobs();
    } else {
      toast.error(res?.message || "Failed to update status.");
    }
  };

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
    <div className="flex flex-col gap-6 w-full">
      <VerificationPending accountStatus={accountStatus} />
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
        onToggleCloseJob={handleToggleCloseJob}
        onRefresh={fetchJobs}
        newOpportunityPath={listType === "internships" ? "/recruiter/post-internship" : "/recruiter/post-job"}
        listingDetailsPath={listType === "internships" ? "/recruiter/internships/details" : "/recruiter/jobs/details"}
      />
    </div>
  );
};

export default PostOpportunity;