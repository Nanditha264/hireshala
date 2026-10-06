import { useMemo, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/Common_ui/Loader/Loader";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import {
  Search,
  ChevronDown,
  Plus,
  Briefcase,
  GraduationCap,
  MoreVertical,
  Edit3,
  Lock,
  Unlock,
  Trash2,
  Users,
  CheckCircle2,
  XCircle,
  RotateCw,
  MapPin,
  X,
  Filter,
} from "lucide-react";

const ITEMS_PER_PAGE = 10;

const filterOptions = [
  { value: "All", label: "All Opportunities" },
  { value: "Jobs", label: "Jobs" },
  { value: "Internships", label: "Internships" },
  { value: "Active", label: "Active" },
  { value: "Closed", label: "Closed" },
];

const ListingsTable = ({
  listings = [],
  loading = false,
  selectedStatus: propSelectedStatus,
  onStatusChange,
  currentPage: propCurrentPage,
  totalPages: propTotalPages,
  totalListings: propTotalListings,
  onPageChange,
  onDeleteJob,
  onToggleCloseJob,
  onRefresh,
  newOpportunityPath = "/recruiter/post-job",
  listingDetailsPath = "/recruiter/jobs/details",
}) => {
  const navigate = useNavigate();

  // Local states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [isPostDropdownOpen, setIsPostDropdownOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [localPage, setLocalPage] = useState(1);
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);

  const filterRef = useRef(null);
  const postRef = useRef(null);
  const actionMenuRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setIsFilterDropdownOpen(false);
      }
      if (postRef.current && !postRef.current.contains(e.target)) {
        setIsPostDropdownOpen(false);
      }
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target)) {
        setActiveActionMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const statsCounts = useMemo(() => {
    const jobs = listings.filter((item) => !item.isInternship).length;
    const internships = listings.filter((item) => item.isInternship).length;
    const active = listings.filter((item) => item.status === "Active").length;
    const closed = listings.filter((item) => item.status === "Closed").length;
    return { jobs, internships, active, closed };
  }, [listings]);

  // Filter listings by Search + Category/Status filter
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      // 1. Search filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase().trim();
        const matchesTitle = String(item.jobTitle || "").toLowerCase().includes(query);
        const matchesDept = String(item.department || "").toLowerCase().includes(query);
        const matchesLoc = String(item.location || "").toLowerCase().includes(query);
        const matchesMode = String(item.mode || "").toLowerCase().includes(query);

        if (!matchesTitle && !matchesDept && !matchesLoc && !matchesMode) {
          return false;
        }
      }

      // 2. Dropdown Filter
      if (selectedFilter === "All") return true;
      if (selectedFilter === "Jobs") return !item.isInternship;
      if (selectedFilter === "Internships") return item.isInternship;
      if (selectedFilter === "Active") return item.status === "Active";
      if (selectedFilter === "Closed") return item.status === "Closed";

      return true;
    });
  }, [listings, searchTerm, selectedFilter]);

  // Pagination logic
  const currentPage = propCurrentPage !== undefined ? propCurrentPage : localPage;
  const totalPages =
    propTotalPages !== undefined
      ? propTotalPages
      : Math.max(1, Math.ceil(filteredListings.length / ITEMS_PER_PAGE));

  const paginatedListings = useMemo(() => {
    if (propCurrentPage !== undefined) return filteredListings;
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredListings.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredListings, currentPage, propCurrentPage]);

  const handlePageChange = (newPage) => {
    if (onPageChange) {
      onPageChange(newPage);
    } else {
      setLocalPage(newPage);
    }
  };

  const handleViewApplications = (item) => {
    navigate(`/recruiter/applications?job=${encodeURIComponent(item.jobTitle)}`, {
      state: { jobId: item.id || item._id, jobTitle: item.jobTitle },
    });
  };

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

  const handleToggleClose = (item) => {
    if (onToggleCloseJob) {
      onToggleCloseJob(item.id || item._id, item.isInternship, item.status);
    }
  };

  const handleDelete = (item) => {
    if (window.confirm(`Are you sure you want to delete "${item.jobTitle}"?`)) {
      if (onDeleteJob) {
        onDeleteJob(item.id || item._id, item.isInternship);
      }
    }
  };

  const handleRefreshClick = () => {
    if (onRefresh) {
      setIsRefreshing(true);
      Promise.resolve(onRefresh()).finally(() => {
        setTimeout(() => setIsRefreshing(false), 500);
      });
    }
  };

  const resetAllFilters = () => {
    setSearchTerm("");
    setSelectedFilter("All");
    setLocalPage(1);
    if (onStatusChange) onStatusChange("All");
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* =====================================================
          PAGE HEADER
          ===================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Jobs &amp; Internships
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Portal
            </span>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Manage all your posted jobs and internships, track applicants, and publish new roles.
          </p>
        </div>

        {/* Action Buttons: Refresh + Post Opportunity */}
        <div className="flex items-center gap-2.5 self-start sm:self-center">
          {onRefresh && (
            <button
              type="button"
              onClick={handleRefreshClick}
              disabled={isRefreshing}
              className="p-2.5 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 shadow-2xs transition-all cursor-pointer active:scale-95 disabled:opacity-50"
              title="Refresh listings"
            >
              <RotateCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-blue-600" : ""}`} />
            </button>
          )}

          {/* Post Job/Internship Action Button */}
          <div className="relative" ref={postRef}>
            <button
              type="button"
              onClick={() => setIsPostDropdownOpen((prev) => !prev)}
              className="bg-gradient-to-r from-[#003996] to-[#005DF6] hover:from-[#002d7a] hover:to-[#004cd1] text-white font-semibold px-4.5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-sm transition-all cursor-pointer active:scale-[0.98]"
            >
              <Plus size={16} strokeWidth={2.5} />
              <span>Post Opportunity</span>
              <ChevronDown
                className={`w-4 h-4 ml-0.5 transition-transform duration-200 ${
                  isPostDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isPostDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <button
                  type="button"
                  onClick={() => {
                    setIsPostDropdownOpen(false);
                    navigate("/recruiter/post-job");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50/70 hover:text-[#003996] transition-colors font-medium text-left cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#003996] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-blue-100">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 group-hover:text-[#003996] transition-colors">
                      Post New Job
                    </div>
                    <div className="text-xs text-slate-400 font-normal">
                      Full-time, Part-time, Contract
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPostDropdownOpen(false);
                    navigate("/recruiter/post-internship");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-purple-50/70 hover:text-purple-600 transition-colors font-medium text-left cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-purple-100">
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 group-hover:text-[#7C3AED] transition-colors">
                      Post New Internship
                    </div>
                    <div className="text-xs text-slate-400 font-normal">
                      College students, project interns
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================
          TOP STAT CARDS (Interactive Filter Cards)
          ===================================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {/* Jobs Card */}
        <div
          onClick={() => {
            setSelectedFilter((prev) => (prev === "Jobs" ? "All" : "Jobs"));
            setLocalPage(1);
          }}
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-4 border-t-[#003996] ${
            selectedFilter === "Jobs"
              ? "border-blue-500 ring-2 ring-blue-500/25 bg-blue-50/15 shadow-sm"
              : "hover:border-slate-300"
          } p-5 shadow-2xs cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-600 font-bold text-xs sm:text-sm tracking-wide">Jobs</p>
            <div className="p-2.5 rounded-xl bg-blue-50 text-[#003996] shrink-0 flex items-center justify-center border border-blue-100 group-hover:scale-105 transition-transform">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-black text-2xl sm:text-3xl leading-none">
              {statsCounts.jobs}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#003996] border border-blue-200/60">
              Live Jobs
            </span>
          </div>
        </div>

        {/* Internships Card */}
        <div
          onClick={() => {
            setSelectedFilter((prev) => (prev === "Internships" ? "All" : "Internships"));
            setLocalPage(1);
          }}
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-4 border-t-[#9333EA] ${
            selectedFilter === "Internships"
              ? "border-purple-500 ring-2 ring-purple-500/25 bg-purple-50/15 shadow-sm"
              : "hover:border-slate-300"
          } p-5 shadow-2xs cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-600 font-bold text-xs sm:text-sm tracking-wide">Internships</p>
            <div className="p-2.5 rounded-xl bg-[#F3E8FF] text-[#9333EA] shrink-0 flex items-center justify-center border border-purple-100 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-black text-2xl sm:text-3xl leading-none">
              {statsCounts.internships}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F3E8FF] text-[#9333EA] border border-purple-200/60">
              Interns
            </span>
          </div>
        </div>

        {/* Active Card */}
        <div
          onClick={() => {
            setSelectedFilter((prev) => (prev === "Active" ? "All" : "Active"));
            setLocalPage(1);
          }}
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-4 border-t-[#10B981] ${
            selectedFilter === "Active"
              ? "border-emerald-500 ring-2 ring-emerald-500/25 bg-emerald-50/15 shadow-sm"
              : "hover:border-slate-300"
          } p-5 shadow-2xs cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-600 font-bold text-xs sm:text-sm tracking-wide">Active</p>
            <div className="p-2.5 rounded-xl bg-[#ECFDF5] text-[#059669] shrink-0 flex items-center justify-center border border-emerald-100 group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-black text-2xl sm:text-3xl leading-none">
              {statsCounts.active}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#ECFDF5] text-[#059669] border border-emerald-200/60">
              Active Now
            </span>
          </div>
        </div>

        {/* Closed Card */}
        <div
          onClick={() => {
            setSelectedFilter((prev) => (prev === "Closed" ? "All" : "Closed"));
            setLocalPage(1);
          }}
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-4 border-t-[#EF4444] ${
            selectedFilter === "Closed"
              ? "border-rose-500 ring-2 ring-rose-500/25 bg-rose-50/15 shadow-sm"
              : "hover:border-slate-300"
          } p-5 shadow-2xs cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between group`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-600 font-bold text-xs sm:text-sm tracking-wide">Closed</p>
            <div className="p-2.5 rounded-xl bg-[#FEF2F2] text-[#DC2626] shrink-0 flex items-center justify-center border border-rose-100 group-hover:scale-105 transition-transform">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-black text-2xl sm:text-3xl leading-none">
              {statsCounts.closed}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FEF2F2] text-[#DC2626] border border-rose-200/60">
              Closed
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================
          SEARCH & FILTER CONTROLS BAR
          ===================================================== */}
      <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        {/* Search input */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setLocalPage(1);
            }}
            placeholder="Search by role title, department, location, work mode..."
            className="w-full h-10 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200/90 rounded-xl pl-10 pr-9 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 font-medium"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setLocalPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5 rounded-full hover:bg-slate-200/60"
              title="Clear search"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2.5">
          {/* Opportunities Filter Dropdown */}
          <div className="relative shrink-0" ref={filterRef}>
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <Filter size={14} />
            </div>
            <button
              type="button"
              onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
              className="w-full sm:w-auto min-w-[190px] h-10 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 rounded-xl pl-9 pr-8 text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-between gap-3 cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <span>
                {filterOptions.find((opt) => opt.value === selectedFilter)?.label || "All Opportunities"}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform ${
                  isFilterDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isFilterDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden">
                {filterOptions.map((opt) => {
                  const isSelected = selectedFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSelectedFilter(opt.value);
                        setIsFilterDropdownOpen(false);
                        setLocalPage(1);
                        if (onStatusChange) onStatusChange(opt.value);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-blue-50 text-[#003996] font-bold"
                          : "text-slate-700 hover:bg-slate-50 font-medium"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Reset Filters button if active */}
          {(searchTerm || selectedFilter !== "All") && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="h-10 px-3 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/70 rounded-xl transition-colors cursor-pointer shrink-0"
              title="Reset all filters"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* =====================================================
          POSTED OPPORTUNITIES TABLE CARD
          ===================================================== */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        {/* Card Header */}
        <div className="px-6 py-4.5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Posted Opportunities
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200/70">
              {filteredListings.length} {filteredListings.length === 1 ? "Listing" : "Listings"}
            </span>
          </div>

          {selectedFilter !== "All" && (
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>Filtering by:</span>
              <span className="font-bold text-[#003996] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60">
                {selectedFilter}
              </span>
            </div>
          )}
        </div>

        {/* Table Content */}
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[920px]">
            <thead>
              <tr className="border-b border-slate-200/90 bg-slate-50/80 text-slate-700 text-xs font-bold uppercase tracking-wider h-12">
                <th className="py-3 px-6 text-left whitespace-nowrap">S.NO.</th>
                <th className="py-3 px-6 text-left whitespace-nowrap">POSITION &amp; ROLE</th>
                <th className="py-3 px-6 text-left whitespace-nowrap">TYPE</th>
                <th className="py-3 px-6 text-left whitespace-nowrap">DEPARTMENT</th>
                <th className="py-3 px-6 text-left whitespace-nowrap">LOCATION</th>
                <th className="py-3 px-6 text-left whitespace-nowrap">MODE</th>
                <th className="py-3 px-6 text-center whitespace-nowrap">APPLICATIONS</th>
                <th className="py-3 px-6 text-left whitespace-nowrap">STATUS</th>
                <th className="py-3 px-6 text-center whitespace-nowrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="9" className="py-14 text-center text-slate-400">
                    <Loader size="medium" text="Loading opportunities..." />
                  </td>
                </tr>
              ) : paginatedListings.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-16 text-center">
                    <div className="flex flex-col items-center justify-center max-w-sm mx-auto text-center">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#003996] flex items-center justify-center mb-3 border border-blue-100">
                        <Briefcase size={22} />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mb-1">
                        No opportunities found
                      </h3>
                      <p className="text-xs text-slate-500 mb-4">
                        {searchTerm || selectedFilter !== "All"
                          ? "No listings match your search or filter criteria. Try clearing them."
                          : "You haven't posted any jobs or internships yet. Post your first opportunity!"}
                      </p>
                      <div className="flex items-center gap-2">
                        {(searchTerm || selectedFilter !== "All") && (
                          <button
                            type="button"
                            onClick={resetAllFilters}
                            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                          >
                            Clear Filters
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => navigate(newOpportunityPath)}
                          className="px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#003996] to-[#005DF6] hover:brightness-110 rounded-xl transition-all cursor-pointer shadow-2xs"
                        >
                          + Post Opportunity
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedListings.map((item, index) => {
                  const sno = (currentPage - 1) * ITEMS_PER_PAGE + index + 1;
                  const isActiveStatus = item.status === "Active";

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-blue-50/30 transition-colors"
                    >
                      {/* S.NO */}
                      <td className="py-4 px-6 text-xs text-slate-400 font-semibold whitespace-nowrap text-left">
                        {String(sno).padStart(2, "0")}
                      </td>

                      {/* POSITION & ROLE */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border shadow-2xs ${
                              item.isInternship
                                ? "bg-purple-50 border-purple-200/70 text-[#7C3AED]"
                                : "bg-blue-50 border-blue-200/70 text-[#003996]"
                            }`}
                          >
                            {item.isInternship ? (
                              <GraduationCap className="w-4 h-4" />
                            ) : (
                              <Briefcase className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <div
                              onClick={() => handleViewApplications(item)}
                              className="font-bold text-slate-900 text-sm hover:text-[#003996] transition-colors cursor-pointer capitalize"
                              title="Click to view candidate applications"
                            >
                              {item.jobTitle}
                            </div>
                            <div className="text-xs text-slate-400 font-medium mt-0.5">
                              <span>
                                {item.openings || 1}{" "}
                                {Number(item.openings) === 1 ? "Opening" : "Openings"}
                              </span>
                              {item.datePosted && item.datePosted !== "N/A" && (
                                <span className="ml-1 text-slate-400">
                                  • {item.datePosted}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* TYPE */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${
                            item.isInternship
                              ? "bg-purple-50 text-[#7C3AED] border-purple-200/70"
                              : "bg-blue-50 text-[#003996] border-blue-200/70"
                          }`}
                        >
                          {item.isInternship ? (
                            <GraduationCap size={13} />
                          ) : (
                            <Briefcase size={13} />
                          )}
                          <span>{item.isInternship ? "Internship" : "Job"}</span>
                        </span>
                      </td>

                      {/* DEPARTMENT */}
                      <td className="py-4 px-6 text-sm text-slate-700 font-medium whitespace-nowrap text-left capitalize">
                        {item.department || "Engineering"}
                      </td>

                      {/* LOCATION */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        <div className="flex items-center gap-1.5 text-sm text-slate-700 font-medium capitalize">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{item.location || "Bengaluru"}</span>
                        </div>
                      </td>

                      {/* MODE */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold uppercase border shadow-2xs ${
                            String(item.mode || "").toLowerCase().includes("remote")
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                              : String(item.mode || "").toLowerCase().includes("hybrid")
                              ? "bg-purple-50 text-purple-700 border-purple-200/70"
                              : "bg-blue-50 text-blue-700 border-blue-200/70"
                          }`}
                        >
                          {item.mode || "Hybrid"}
                        </span>
                      </td>

                      {/* APPLICATIONS */}
                      <td className="py-4 px-6 whitespace-nowrap text-center">
                        <button
                          type="button"
                          onClick={() => handleViewApplications(item)}
                          className="h-8 px-3.5 bg-blue-50/80 hover:bg-blue-100 text-[#003996] font-bold text-xs rounded-full inline-flex items-center gap-1.5 border border-blue-200/80 transition-all cursor-pointer shadow-2xs hover:shadow-sm active:scale-95 group"
                          title="View applicants for this role"
                        >
                          <Users className="w-3.5 h-3.5 text-blue-600 group-hover:scale-110 transition-transform" />
                          <span>{item.applicationsCount || 0}</span>
                        </button>
                      </td>

                      {/* STATUS */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        {isActiveStatus ? (
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Active
                          </span>
                        ) : (
                          <span className="bg-rose-50 text-rose-700 border border-rose-200/70 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-rose-500" />
                            Closed
                          </span>
                        )}
                      </td>

                      {/* ACTIONS */}
                      <td className="py-4 px-6 whitespace-nowrap text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleViewApplications(item)}
                            className="h-8 px-3 rounded-lg border border-blue-200/80 bg-blue-50/60 hover:bg-blue-100/80 text-[#003996] text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs hover:shadow-xs active:scale-95"
                            title="View candidate applications"
                          >
                            <Users className="w-3.5 h-3.5" />
                            <span>Candidates</span>
                          </button>

                          <div className="relative inline-block">
                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveActionMenuId((prev) =>
                                  prev === item.id ? null : item.id
                                );
                              }}
                              className="size-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                              aria-label="More options"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>

                            {/* Dropdown Menu */}
                            {activeActionMenuId === item.id && (
                              <div
                                ref={actionMenuRef}
                                onMouseDown={(e) => e.stopPropagation()}
                                onClick={(e) => e.stopPropagation()}
                                className="absolute right-0 top-full mt-1.5 w-40 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden text-left"
                              >
                                <button
                                  type="button"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveActionMenuId(null);
                                    handleEditListing(item);
                                  }}
                                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                                  <span>Edit</span>
                                </button>

                                <button
                                  type="button"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveActionMenuId(null);
                                    handleToggleClose(item);
                                  }}
                                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                                >
                                  {isActiveStatus ? (
                                    <>
                                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                                      <span>Close</span>
                                    </>
                                  ) : (
                                    <>
                                      <Unlock className="w-3.5 h-3.5 text-slate-400" />
                                      <span>Reopen</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveActionMenuId(null);
                                    handleDelete(item);
                                  }}
                                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors text-left border-t border-slate-100 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Common Pagination */}
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredListings.length}
          rowsPerPage={ITEMS_PER_PAGE}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default ListingsTable;