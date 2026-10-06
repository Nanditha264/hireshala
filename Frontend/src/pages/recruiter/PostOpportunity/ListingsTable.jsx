import { useMemo, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/Common_ui/Loader/Loader";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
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
  const [localPage, setLocalPage] = useState(1);

  const filterRef = useRef(null);
  const postRef = useRef(null);
  const actionMenuRef = useRef(null);

  const [activeActionMenuId, setActiveActionMenuId] = useState(null);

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
  const totalPages = propTotalPages !== undefined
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
    navigate("/recruiter/candidates", {
      state: { jobId: item.id, jobTitle: item.jobTitle },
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
      onToggleCloseJob(item.id, item.isInternship, item.status);
    }
  };

  const handleDelete = (item) => {
    if (onDeleteJob) {
      onDeleteJob(item.id, item.isInternship);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Jobs &amp; Internships
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage all your posted jobs and internships.
          </p>
        </div>

        {/* Post Job/Internship Action Button */}
        <div className="relative" ref={postRef}>
          <button
            type="button"
            onClick={() => setIsPostDropdownOpen((prev) => !prev)}
            className="w-full sm:w-auto bg-gradient-to-r from-[#003996] to-[#005DF6] cursor-pointer hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm shadow-sm transition-all"
          >
            <span> + Post Job / Internship</span>
            <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${isPostDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isPostDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  setIsPostDropdownOpen(false);
                  navigate("/recruiter/post-job");
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium text-left"
              >
                <Briefcase className="w-4 h-4 text-blue-600" />
                <span>Post New Job</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPostDropdownOpen(false);
                  navigate("/recruiter/post-internship");
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-600 transition-colors font-medium text-left"
              >
                <GraduationCap className="w-4 h-4 text-purple-600" />
                <span>Post New Internship</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================
          TOP STAT CARDS (Image 1 & Image 2 Style)
          ===================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
        {/* Jobs Card */}
        <div
          onClick={() => {
            setSelectedFilter((prev) => (prev === "Jobs" ? "All" : "Jobs"));
            setLocalPage(1);
          }}
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-[3.5px] border-t-[#2563EB] ${selectedFilter === "Jobs"
            ? "border-blue-500 ring-2 ring-blue-500/20"
            : "hover:border-slate-300"
            } p-5 shadow-sm cursor-pointer transition-all hover:shadow-md flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-500 font-semibold text-xs sm:text-sm tracking-wide">Jobs</p>
            <div className="p-2.5 rounded-xl bg-[#EFF6FF] text-[#2563EB] shrink-0 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none">
              {statsCounts.jobs}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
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
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-[3.5px] border-t-[#9333EA] ${selectedFilter === "Internships"
            ? "border-purple-500 ring-2 ring-purple-500/20"
            : "hover:border-slate-300"
            } p-5 shadow-sm cursor-pointer transition-all hover:shadow-md flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-500 font-semibold text-xs sm:text-sm tracking-wide">Internships</p>
            <div className="p-2.5 rounded-xl bg-[#F3E8FF] text-[#9333EA] shrink-0 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none">
              {statsCounts.internships}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F3E8FF] text-[#9333EA]">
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
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-[3.5px] border-t-[#10B981] ${selectedFilter === "Active"
            ? "border-emerald-500 ring-2 ring-emerald-500/20"
            : "hover:border-slate-300"
            } p-5 shadow-sm cursor-pointer transition-all hover:shadow-md flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-500 font-semibold text-xs sm:text-sm tracking-wide">Active</p>
            <div className="p-2.5 rounded-xl bg-[#ECFDF5] text-[#059669] shrink-0 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none">
              {statsCounts.active}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669]">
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
          className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-[3.5px] border-t-[#EF4444] ${selectedFilter === "Closed"
            ? "border-rose-500 ring-2 ring-rose-500/20"
            : "hover:border-slate-300"
            } p-5 shadow-sm cursor-pointer transition-all hover:shadow-md flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-slate-500 font-semibold text-xs sm:text-sm tracking-wide">Closed</p>
            <div className="p-2.5 rounded-xl bg-[#FEF2F2] text-[#DC2626] shrink-0 flex items-center justify-center">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 mt-4">
            <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none">
              {statsCounts.closed}
            </p>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FEF2F2] text-[#DC2626]">
              Closed
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================
          SEARCH & FILTER CONTROLS ROW
          ===================================================== */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">

        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setLocalPage(1);
            }}
            placeholder="Search job or internship..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
          />
        </div>

        {/* Opportunities Filter Dropdown */}
        <div className="relative" ref={filterRef}>
          <button
            type="button"
            onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
            className="w-full sm:w-auto min-w-[200px] px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 flex items-center justify-between gap-3 shadow-sm hover:border-slate-300 focus:outline-none transition-all"
          >
            <span>
              {filterOptions.find((opt) => opt.value === selectedFilter)?.label || "All Opportunities"}
            </span>
            <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isFilterDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isFilterDropdownOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden">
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
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${isSelected
                      ? "bg-[#005DF6] text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-50 font-normal"
                      }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* =====================================================
          POSTED OPPORTUNITIES CARD TABLE
          ===================================================== */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">

        {/* Card Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Posted Opportunities
          </h2>
          <span className="text-slate-300 font-light">|</span>
          <span className="text-slate-400 text-sm font-normal">
            {filteredListings.length} Opportunities
          </span>
        </div>

        {/* Table Content */}
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">S.NO.</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">POSITION</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">TYPE</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">DEPARTMENT</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">LOCATION</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">MODE</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-center whitespace-nowrap">APPLICATIONS</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">STATUS</th>
                <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="9" className="py-12 text-center text-slate-400">
                    <Loader size="medium" text="Loading opportunities..." />
                  </td>
                </tr>
              ) : paginatedListings.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-12 text-center text-slate-400 text-sm">
                    No posted opportunities found.
                  </td>
                </tr>
              ) : (
                paginatedListings.map((item, index) => {
                  const sno = (currentPage - 1) * ITEMS_PER_PAGE + index + 1;
                  const isActiveStatus = item.status === "Active";

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/60 transition-colors"
                    >
                      {/* S.NO */}
                      <td className="py-4 px-6 text-sm text-slate-500 font-medium whitespace-nowrap text-left">
                        {sno}
                      </td>

                      {/* POSITION */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${item.isInternship
                              ? "bg-purple-50 border-purple-200/60 text-[#7C3AED]"
                              : "bg-blue-50 border-blue-200/60 text-[#003996]"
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
                              onClick={() =>
                                navigate(`/recruiter/candidates?jobId=${item.id || item._id}`)
                              }
                              className="font-bold text-slate-900 text-sm hover:text-[#003996] transition-colors cursor-pointer capitalize"
                            >
                              {item.jobTitle}
                            </div>
                            <div className="text-xs text-slate-400 font-medium mt-0.5">
                              {item.openings || 1}{" "}
                              {Number(item.openings) === 1 ? "Opening" : "Openings"}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* TYPE */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${item.isInternship
                            ? "bg-purple-50 text-[#7C3AED] border-purple-200/60"
                            : "bg-blue-50 text-[#003996] border-blue-200/60"
                            }`}
                        >
                          {item.isInternship ? "Internship" : "Job"}
                        </span>
                      </td>

                      {/* DEPARTMENT */}
                      <td className="py-4 px-6 text-sm text-slate-600 font-medium whitespace-nowrap text-left capitalize">
                        {item.department || "Engineering"}
                      </td>

                      {/* LOCATION */}
                      <td className="py-4 px-6 text-sm text-slate-600 font-medium whitespace-nowrap text-left capitalize">
                        {item.location || "Bengaluru"}
                      </td>

                      {/* MODE */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/70 uppercase">
                          {item.mode || "Hybrid"}
                        </span>
                      </td>

                      {/* APPLICATIONS */}
                      <td className="py-4 px-6 whitespace-nowrap text-center">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/recruiter/candidates?jobId=${item.id || item._id}`)
                          }
                          className="h-7 px-3 bg-blue-50 hover:bg-blue-100/80 text-[#003996] font-bold text-xs rounded-full inline-flex items-center gap-1.5 border border-blue-200/60 transition-colors cursor-pointer"
                          title="View candidates"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>{item.applicationsCount || 0}</span>
                        </button>
                      </td>

                      {/* STATUS */}
                      <td className="py-4 px-6 whitespace-nowrap text-left">
                        {isActiveStatus ? (
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Active
                          </span>
                        ) : (
                          <span className="bg-rose-50 text-rose-700 border border-rose-200/60 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            Closed
                          </span>
                        )}
                      </td>

                      {/* ACTIONS */}
                      <td className="py-4 px-6 whitespace-nowrap text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              navigate(`/recruiter/candidates?jobId=${item.id || item._id}`)
                            }
                            className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#003996] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                            title="View candidates"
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
                                setActiveActionMenuId((prev) => (prev === item.id ? null : item.id));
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
                                className="absolute right-0 top-full mt-1.5 w-36 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden"
                              >
                                <button
                                  type="button"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveActionMenuId(null);
                                    handleEditListing(item);
                                  }}
                                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5 text-slate-500" />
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
                                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                                >
                                  {isActiveStatus ? (
                                    <>
                                      <Lock className="w-3.5 h-3.5 text-slate-500" />
                                      <span>Close</span>
                                    </>
                                  ) : (
                                    <>
                                      <Unlock className="w-3.5 h-3.5 text-slate-500" />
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
                                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors text-left border-t border-slate-100 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5 text-red-500" />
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