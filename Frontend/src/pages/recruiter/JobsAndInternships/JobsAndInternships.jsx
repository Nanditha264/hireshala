import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import VerificationPending from "../PostOpportunity/VerificationPending";
import JobsHeader from "./JobsHeader";
import JobsStats from "./JobsStats";
import JobsFilters from "./JobsFilters";
import JobsTable from "./JobsTable";

import {
  getRecruiterPostedJobs,
  updateJob,
  deleteJob,
} from "../../../services/recuriter/recruiter-job";
import {
  getRecruiterPostedInternships,
  updateInternship,
  deleteInternship,
} from "../../../services/recuriter/recruiter-internship";
import { recruiterProfile } from "../../../services/recuriter/recruiter-profile";

import { isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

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

const formatListingItem = (item, isInternship) => {
  if (!item) return null;

  const rawDeadline =
    item.applicationDeadline || item.applicationEndDate || item.deadline;
  const isExpired = isDeadlineExpired(item) || isDeadlineExpired(rawDeadline);
  const rawStatusUpper = String(item.status || "").toUpperCase();

  const isClosedStatus =
    isExpired || rawStatusUpper === "CLOSED" || rawStatusUpper === "EXPIRED";

  const openings =
    item.numberOfOpenings ||
    item.openings ||
    item.vacancies ||
    item.noOfPost ||
    item.positions ||
    (isInternship ? 2 : 3);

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
    rawStatus: isClosedStatus ? "EXPIRED" : (rawStatusUpper || "PUBLISHED"),
    views: item.views || item.viewsCount || 0,
    datePosted: item.createdAt || item.publishedAt || item.datePosted
      ? new Date(item.createdAt || item.publishedAt || item.datePosted)
        .toISOString()
        .split("T")[0]
      : "N/A",
    rawJob: {
      ...item,
      status: isClosedStatus ? "EXPIRED" : (rawStatusUpper || "PUBLISHED"),
    },
    isInternship,
  };
};

const JobsAndInternships = () => {
  const navigate = useNavigate();

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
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

  // Fetch Jobs & Internships from Backend
  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const [jobRes, internRes] = await Promise.all([
        getRecruiterPostedJobs({ page: 1, limit: 50 }),
        getRecruiterPostedInternships({ page: 1, limit: 50 }),
      ]);

      const combined = [];

      // Process Jobs
      const jobItems = jobRes.data?.data?.jobs || jobRes.data?.jobs || jobRes.data?.data || jobRes.data || [];
      if (Array.isArray(jobItems)) {
        jobItems.forEach((j) => {
          const formatted = formatListingItem(j, false);
          if (formatted) combined.push(formatted);
        });
      }

      // Process Internships
      const internItems = internRes.data?.data?.internships || internRes.data?.internships || internRes.data?.data || internRes.data || [];
      if (Array.isArray(internItems)) {
        internItems.forEach((i) => {
          const formatted = formatListingItem(i, true);
          if (formatted) combined.push(formatted);
        });
      }

      if (combined.length === 0) {
        setListings(MOCK_FALLBACK_LISTINGS);
      } else {
        setListings(combined);
      }
    } catch (err) {
      console.error("Error fetching recruiter listings:", err);
      setListings(MOCK_FALLBACK_LISTINGS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  // Handle Edit Listing
  const handleEditListing = (item) => {
    const targetPath = item.isInternship
      ? "/recruiter/internships/details"
      : "/recruiter/jobs/details";

    navigate(targetPath, {
      state: {
        jobData: item.rawJob,
        jobId: item.id || item._id,
        internshipData: item.rawJob,
        internshipId: item.id || item._id,
      },
    });
  };

  // Handle Toggle Status (Close / Reopen)
  const handleToggleCloseJob = async (item) => {
    const isIntern = item.isInternship;
    const newStatus = item.status === "Closed" ? "PUBLISHED" : "CLOSED";

    let res = isIntern
      ? await updateInternship(item.id, { status: newStatus })
      : await updateJob(item.id, { status: newStatus });

    if (!res?.success) {
      res = isIntern
        ? await updateJob(item.id, { status: newStatus })
        : await updateInternship(item.id, { status: newStatus });
    }

    if (res?.success) {
      toast.success(
        `Opportunity ${newStatus === "CLOSED" ? "closed" : "reopened"} successfully!`
      );
      fetchListings();
    } else {
      toast.error(res?.message || "Failed to update status.");
    }
  };

  // Handle Delete Opportunity
  const handleDeleteJob = async (item) => {
    const isIntern = item.isInternship;
    let res = isIntern ? await deleteInternship(item.id) : await deleteJob(item.id);

    if (!res?.success) {
      res = isIntern ? await deleteJob(item.id) : await deleteInternship(item.id);
    }

    if (res?.success) {
      toast.success("Opportunity deleted successfully!");
      fetchListings();
    } else {
      toast.error(res?.message || "Failed to delete item.");
    }
  };

  // Filter listings by Search + Filter dropdown
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      // Search query filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase().trim();
        const matchesTitle = String(item.jobTitle || "").toLowerCase().includes(query);
        const matchesDept = formatFieldSafe(item.department).toLowerCase().includes(query);
        const matchesLoc = formatLocationSafe(item.location, item.isRemote).toLowerCase().includes(query);
        const matchesMode = formatFieldSafe(item.mode).toLowerCase().includes(query);

        if (!matchesTitle && !matchesDept && !matchesLoc && !matchesMode) {
          return false;
        }
      }

      // Dropdown filter
      if (selectedFilter === "All") return true;
      if (selectedFilter === "Jobs") return !item.isInternship;
      if (selectedFilter === "Internships") return item.isInternship;
      if (selectedFilter === "Active") return item.status === "Active";
      if (selectedFilter === "Closed") return item.status === "Closed";

      return true;
    });
  }, [listings, searchTerm, selectedFilter]);

  // Paginated listings slice
  const itemsPerPage = 10;
  const totalPages = Math.max(1, Math.ceil(filteredListings.length / itemsPerPage));
  const paginatedListings = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredListings.slice(start, start + itemsPerPage);
  }, [filteredListings, currentPage]);

  return (
    <div className="flex flex-col gap-6 w-full">
      <VerificationPending accountStatus={accountStatus} />

      {/* Page Header */}
      <JobsHeader />

      {/* Top 4 Stat Cards */}
      <JobsStats
        listings={listings}
        selectedFilter={selectedFilter}
        onSelectFilter={(filterKey) => {
          setSelectedFilter((prev) => (prev === filterKey ? "All" : filterKey));
          setCurrentPage(1);
        }}
      />

      {/* Search & Filter Controls */}
      <JobsFilters
        searchTerm={searchTerm}
        onSearchChange={(val) => {
          setSearchTerm(val);
          setCurrentPage(1);
        }}
        selectedFilter={selectedFilter}
        onFilterChange={(val) => {
          setSelectedFilter(val);
          setCurrentPage(1);
        }}
      />

      {/* Opportunity Table with 3-dots Menu & Pagination */}
      <JobsTable
        listings={paginatedListings}
        loading={loading}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onEditListing={handleEditListing}
        onToggleCloseJob={handleToggleCloseJob}
        onDeleteJob={handleDeleteJob}
      />
    </div>
  );
};

export default JobsAndInternships;
