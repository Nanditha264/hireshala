import { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import ListingsTable from "./ListingsTable";
import {
  getRecruiterDashboardStats,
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

import { isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";
import { addStoredDeletedId } from "../Dashboard/component/dashboardHelpers";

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

  const isUnderReviewStatus =
    rawStatusUpper.includes("REVIEW") ||
    rawStatusUpper === "UNDER_REVIEW" ||
    rawStatusUpper === "PENDING";

  const isDraftStatus = rawStatusUpper === "DRAFT";
  const isRejectedStatus =
    rawStatusUpper.includes("REJECT") ||
    rawStatusUpper === "REJECTED";

  let displayStatus = "Active";
  if (isClosedStatus) displayStatus = "Closed";
  else if (isUnderReviewStatus) displayStatus = "Under Review";
  else if (isDraftStatus) displayStatus = "Draft";
  else if (isRejectedStatus) displayStatus = "Rejected";
  else if (DISPLAY_STATUS_MAP[rawStatusUpper]) {
    displayStatus = DISPLAY_STATUS_MAP[rawStatusUpper];
  }

  let applicantsCount = 0;
  if (item.applicationsCount != null) applicantsCount = Number(item.applicationsCount);
  else if (item.applicantsCount != null) applicantsCount = Number(item.applicantsCount);
  else if (item.totalApplicants != null) applicantsCount = Number(item.totalApplicants);
  else if (Array.isArray(item.applications)) applicantsCount = item.applications.length;

  return {
    id: item._id || item.id,
    _id: item._id || item.id,
    jobTitle: item.title || item.jobTitle || item.internshipTitle || "Untitled Opportunity",
    openings: item.numberOfOpenings || item.openings || 1,
    isInternship: Boolean(isInternship),
    location: item.location?.city || item.location || "Bengaluru",
    mode: item.workMode || item.mode || "Hybrid",
    applicationsCount: applicantsCount,
    status: displayStatus,
    rawStatus: item.status,
    rawJob: item,
  };
};

const PostOpportunity = ({ listType = "all" }) => {
  const location = useLocation();
  const basePath = location.pathname.startsWith("/premium-hr-recruiter")
    ? "/premium-hr-recruiter"
    : "/recruiter-manage-hiring";
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);

      const params = {
        page: currentPage,
        limit: 10,
      };

      if (statusFilter && statusFilter !== "All") {
        const backendStatus = STATUS_FILTER_MAP[statusFilter] || statusFilter;
        params.status = backendStatus;
      }

      if (listType === "internships") {
        const [internRes] = await Promise.allSettled([
          getRecruiterPostedInternships(params),
        ]);

        if (internRes.status === "fulfilled" && internRes.value?.success) {
          const iData = internRes.value.data?.data || internRes.value.data || {};
          const internList = Array.isArray(iData.internships)
            ? iData.internships
            : Array.isArray(iData)
            ? iData
            : [];

          const formatted = internList.map((item) => formatListingItem(item, true)).filter(Boolean);
          setListings(formatted);
          if (iData.pagination) {
            setPagination(iData.pagination);
          } else {
            setPagination({
              total: formatted.length,
              page: currentPage,
              limit: 10,
              totalPages: Math.max(1, Math.ceil(formatted.length / 10)),
            });
          }
        } else {
          setListings([]);
        }
      } else {
        const [jobsRes, internRes] = await Promise.allSettled([
          getRecruiterPostedJobs(params),
          listType === "all" ? getRecruiterPostedInternships(params) : Promise.resolve(null),
        ]);

        let combined = [];

        if (jobsRes.status === "fulfilled" && jobsRes.value?.success) {
          const jData = jobsRes.value.data?.data || jobsRes.value.data || {};
          const jList = Array.isArray(jData.jobs) ? jData.jobs : Array.isArray(jData) ? jData : [];
          combined.push(...jList.map((item) => formatListingItem(item, false)).filter(Boolean));
          if (jData.pagination) setPagination(jData.pagination);
        }

        if (internRes && internRes.status === "fulfilled" && internRes.value?.success) {
          const iData = internRes.value.data?.data || internRes.value.data || {};
          const iList = Array.isArray(iData.internships) ? iData.internships : Array.isArray(iData) ? iData : [];
          combined.push(...iList.map((item) => formatListingItem(item, true)).filter(Boolean));
        }

        setListings(combined);
      }
    } catch (err) {
      console.error("Error fetching opportunities:", err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, statusFilter, listType]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleDeleteJob = async (id, isInternship) => {
    try {
      addStoredDeletedId(id);
      let res;
      if (isInternship) {
        res = await deleteInternship(id);
      } else {
        res = await deleteJob(id);
      }

      if (res?.success) {
        toast.success("Opportunity deleted successfully");
        fetchJobs();
      } else {
        toast.error(res?.message || "Failed to delete opportunity");
      }
    } catch {
      toast.error("Failed to delete opportunity");
    }
  };

  const handleToggleCloseJob = async (id, isInternship, currentStatus) => {
    try {
      const newStatus = currentStatus === "Closed" ? "PUBLISHED" : "CLOSED";
      let res;
      if (isInternship) {
        res = await updateInternship(id, { status: newStatus });
      } else {
        res = await updateJob(id, { status: newStatus });
      }

      if (res?.success) {
        toast.success(
          newStatus === "CLOSED" ? "Opportunity closed" : "Opportunity reopened as active"
        );
        fetchJobs();
      } else {
        toast.error(res?.message || "Failed to update status");
      }
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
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
        newOpportunityPath={
          listType === "internships"
? `${basePath}/internship-post`
            : `${basePath}/job-post`
        }
        listingDetailsPath={
          listType === "internships"
            ? `${basePath}/internships/details`
            : `${basePath}/jobs/details`
        }
      />
    </div>
  );
};

export default PostOpportunity;
