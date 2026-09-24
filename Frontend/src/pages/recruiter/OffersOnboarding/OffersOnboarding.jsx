"use client";

import { useState, useRef, useEffect } from "react";
import {
  statusStyles,
  STATUS_LABELS,
  STATUS_MAP,
  OFFER_TYPE_MAP,
  PAGE_SIZE_OPTIONS,
  STATUS_FILTER_OPTIONS,
  TYPE_FILTER_OPTIONS,
  statusLabel,
  isRecord,
  toDisplayValue,
  normalizeId,
  getOfferId,
  getCandidateId,
  extractApiData,
  getApiErrorMessage,
  toSafeNonNegativeInteger,
  buildOfferParams,
  stripHtmlToText,
  formatDetailDate,
  computePages,
  normalizeOffer,
} from "./offerUtils";

import SendOfferModal from "./components/SendOfferModal";
import toast from "react-hot-toast";
import {
  getRecruiterOffers,
  getRecruiterOfferStats,
  getRecruiterOfferDetails,
} from "../../../services/recuriter/recuriter-offer";
import CandidateProfilePanel from "../Candidates/CandidateProfilePanel";
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  MoreVertical,
  BriefcaseBusiness,
  Send,
  Users,
  Hourglass,
  X,
} from "lucide-react";
import StatCard from "./components/StatCard";
/* ============================================================
   SUBCOMPONENTS
   ============================================================ */

const PaginationControls = ({
  safeCurrentPage,
  totalPages,
  setCurrentPage,
  rowsPerPage,
  onRowsPerPageChange,
  maxVisiblePages,
  buttonSize,
  borderClass,
}) => {
  const pages = Array.from(
    { length: Math.min(maxVisiblePages, totalPages) },
    (_, i) => i + 1
  );

  return (
    <>
      <button
        type="button"
        disabled={safeCurrentPage === 1}
        onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
        className={`flex ${buttonSize} items-center justify-center text-[#8B9BB1] transition hover:bg-[#F4F7FC] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronLeft size={17} />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => setCurrentPage(page)}
          className={`flex ${buttonSize} items-center justify-center ${borderClass} text-[12px] font-medium transition ${
            safeCurrentPage === page
              ? "border-[#2166E8] bg-[#2166E8] text-white"
              : "border-[#DCE4EF] bg-white text-[#526783] hover:bg-[#F4F7FC]"
          }`}
        >
          {page}
        </button>
      ))}

      {totalPages > maxVisiblePages + 1 && (
        <>
          <span className="px-1 text-[13px] text-[#8B9BB1]">...</span>
          <button
            type="button"
            onClick={() => setCurrentPage(totalPages)}
            className={`flex ${buttonSize} items-center justify-center ${borderClass} text-[12px] font-medium transition ${
              safeCurrentPage === totalPages
                ? "border-[#2166E8] bg-[#2166E8] text-white"
                : "border-[#DCE4EF] bg-white text-[#526783] hover:bg-[#F4F7FC]"
            }`}
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        type="button"
        disabled={safeCurrentPage === totalPages || totalPages === 0}
        onClick={() =>
          setCurrentPage((page) => Math.min(totalPages, page + 1))
        }
        className={`flex ${buttonSize} items-center justify-center text-[#8B9BB1] transition hover:bg-[#F4F7FC] disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronRight size={17} />
      </button>
    </>
  );
};

const RowsPerPageSelect = ({
  rowsPerPage,
  onRowsPerPageChange,
  heightClass,
}) => (
  <div className="flex items-center justify-center gap-2 text-[11px] text-[#657995] sm:text-[12px]">
    <span className="whitespace-nowrap">Rows per page</span>

    <div className="relative">
      <select
        value={rowsPerPage}
        onChange={(e) => onRowsPerPageChange(e.target.value)}
        className={`${heightClass} min-w-[58px] appearance-none rounded-[7px] border border-[#DCE4EF] bg-white px-3 pr-7 text-[12px] text-[#34445C] outline-none focus:border-[#2166E8]`}
      >
        {PAGE_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>

      <ChevronDown
        size={14}
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#657995]"
      />
    </div>
  </div>
);

/* ============================================================
   MAIN COMPONENT
   ============================================================ */

const OffersOnboarding = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Status");
  const [typeFilter, setTypeFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [viewCandidate, setViewCandidate] = useState(null);
const [openStatusMenu, setOpenStatusMenu] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [totalCandidates, setTotalCandidates] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Offer details
  const [selectedOfferDetails, setSelectedOfferDetails] = useState(null);
  const [offerDetailsLoading, setOfferDetailsLoading] = useState(false);
  const [offerDetailsError, setOfferDetailsError] = useState("");
  const detailsRequestId = useRef(0);

  // Offer stats
  const [offerStats, setOfferStats] = useState({
    totalOffers: 0,
    offerSent: 0,
    onboarding: 0,
    pending: 0,
  });
  const [statsError, setStatsError] = useState("");

  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const statusRef = useRef(null);
  const filterRef = useRef(null);

  const offersRequestId = useRef(0);

  /* ============================================================
     SEARCH DEBOUNCE
     ============================================================ */

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  /* ============================================================
     CLOSE DROPDOWNS
     ============================================================ */

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (statusRef.current && !statusRef.current.contains(event.target)) {
        setIsStatusOpen(false);
      }
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ============================================================
     OFFER STATS API
     ============================================================ */

  useEffect(() => {
    let isMounted = true;

    const fetchOfferStats = async () => {
      try {
        const response = await getRecruiterOfferStats();

        if (!isMounted) return;

        const apiData = extractApiData(response);

        if (
          !isRecord(apiData) ||
          response?.success === false ||
          apiData?.success === false
        ) {
          throw new Error(
            getApiErrorMessage(response, "Failed to fetch offer stats.")
          );
        }

        setOfferStats({
          totalOffers: toSafeNonNegativeInteger(apiData?.totalOffers),
          offerSent: toSafeNonNegativeInteger(apiData?.offerSent),
          onboarding: toSafeNonNegativeInteger(apiData?.onboarding),
          pending: toSafeNonNegativeInteger(apiData?.pending),
        });
        setStatsError("");
      } catch (err) {
        if (!isMounted) return;
        setStatsError(
          getApiErrorMessage(err, "Failed to fetch offer stats.")
        );
      }
    };

    fetchOfferStats();

    return () => {
      isMounted = false;
    };
  }, []);

  const { totalOffers, offerSent, onboarding, pending } = offerStats;

  /* ============================================================
     OFFERS LIST API
     ============================================================ */

  useEffect(() => {
    let isMounted = true;
    const requestId = ++offersRequestId.current;

    const fetchOffers = async () => {
      try {
        setLoading(true);
        setError("");

        const params = buildOfferParams({
          currentPage,
          rowsPerPage,
          debouncedSearch,
          statusFilter,
          typeFilter,
        });

        const response = await getRecruiterOffers(params);

        if (!isMounted || requestId !== offersRequestId.current) return;

        const apiData = extractApiData(response);

        if (
          !isRecord(apiData) ||
          response?.success === false ||
          apiData?.success === false
        ) {
          throw new Error(
            getApiErrorMessage(response, "Failed to fetch offers.")
          );
        }

        if (!Array.isArray(apiData.offers)) {
          throw new Error("Invalid offers API response.");
        }

        const pagination = isRecord(apiData.pagination)
          ? apiData.pagination
          : {};

        const normalizedOffers = apiData.offers
          .filter(isRecord)
          .map((offer, index) =>
            normalizeOffer(offer, index, currentPage, rowsPerPage)
          );

        const total = toSafeNonNegativeInteger(pagination.total);
        const pages = computePages(
          toSafeNonNegativeInteger(pagination.totalPages),
          total,
          rowsPerPage
        );

        setCandidates(normalizedOffers);
        setTotalCandidates(total);
        setTotalPages(pages);

        if (pages > 0 && currentPage > pages) {
          setCurrentPage(pages);
        } else if (pages === 0 && currentPage !== 1) {
          setCurrentPage(1);
        }
      } catch (err) {
        if (!isMounted || requestId !== offersRequestId.current) return;

        setCandidates([]);
        setTotalCandidates(0);
        setTotalPages(0);
        setError(getApiErrorMessage(err, "Failed to fetch offers."));
      } finally {
        if (isMounted && requestId === offersRequestId.current) {
          setLoading(false);
        }
      }
    };

    fetchOffers();

    return () => {
      isMounted = false;
    };
  }, [currentPage, rowsPerPage, debouncedSearch, statusFilter, typeFilter]);

  /* ============================================================
     OFFER DETAILS API
     ============================================================ */

  const handleViewDetails = async (candidate) => {
    const offerId = getOfferId(candidate);

    if (!offerId) {
      setOpenMenu(null);
      setOfferDetailsError("Offer ID is missing.");
      setSelectedOfferDetails(null);
      return;
    }

    const requestId = ++detailsRequestId.current;

    try {
      setOpenMenu(null);
      setOfferDetailsLoading(true);
      setOfferDetailsError("");
      setSelectedOfferDetails(null);

      const response = await getRecruiterOfferDetails(offerId);

      if (requestId !== detailsRequestId.current) return;

      const apiData = extractApiData(response);

      if (
        !isRecord(apiData) ||
        response?.success === false ||
        apiData?.success === false
      ) {
        throw new Error(
          getApiErrorMessage(response, "Offer details not found.")
        );
      }

      if (!getOfferId(apiData)) {
        throw new Error("Invalid offer details response.");
      }

      setSelectedOfferDetails(apiData);
    } catch (err) {
      if (requestId !== detailsRequestId.current) return;

      setOfferDetailsError(
        getApiErrorMessage(err, "Failed to fetch offer details.")
      );
      setSelectedOfferDetails(null);
    } finally {
      if (requestId === detailsRequestId.current) {
        setOfferDetailsLoading(false);
      }
    }
  };

  /* ============================================================
     PAGINATION DERIVED VALUES
     ============================================================ */

  const safeCurrentPage =
    totalPages === 0 ? 1 : Math.max(1, Math.min(currentPage, totalPages));

  const startIndex =
    totalCandidates === 0 ? 0 : (safeCurrentPage - 1) * rowsPerPage;

  const visibleCandidates = candidates;

  /* ============================================================
     FILTER HANDLERS
     ============================================================ */

  const handleSearch = (value) => {
    setSearch(value);
    if (currentPage !== 1) setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleTypeChange = (value) => {
    setTypeFilter(value);
    setCurrentPage(1);
  };

  const handleRowsPerPageChange = (value) => {
    const parsedValue = Number(value);
    if (!PAGE_SIZE_OPTIONS.includes(parsedValue)) return;
    setRowsPerPage(parsedValue);
    setCurrentPage(1);
  };

  /* ============================================================
     EXPORT CSV
     ============================================================ */

  const exportCSV = () => {
    if (!Array.isArray(candidates) || candidates.length === 0) return;

    const headers = [
      "S.No.",
      "Candidate",
      "Email",
      "Role",
      "Department",
      "Compensation",
      "Status",
      "Target DOJ",
    ];

    const rows = candidates.map((candidate) => [
      candidate.serialNo,
      candidate.name,
      candidate.email,
      candidate.role,
      candidate.department,
      candidate.compensation,
      candidate.status,
      candidate.doj,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replaceAll('"', '""')}"`
          )
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "offers-onboarding.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  /* ============================================================
     RENDER
     ============================================================ */

  return (
    <div className="w-full min-w-0 bg-[#F4F7FC] p-4 sm:p-5 md:p-6">
      {/* Mobile Page Header */}
      <div className="mb-4 block sm:hidden">
        <h1 className="text-[24px] font-bold leading-[32px] tracking-[0px] text-[#002068] font-['Inter',sans-serif]">
          Offers & Onboarding
        </h1>
        <p className="mt-2 text-[14px] font-normal leading-[20px] tracking-[0px] align-middle text-[#6B7280] font-['Inter',sans-serif]">
          Manage offer creation, email delivery, and onboarding progress for
          shortlisted candidates.
        </p>
      </div>

      {/* Desktop Page Title */}
      <h1 className="mb-2 hidden text-xl font-medium text-[#465066] sm:block md:text-2xl">
        Manage offer creation, email delivery, and onboarding progress for
        shortlisted candidates.
      </h1>

      {/* OFFER SUMMARY */}
      <div className="mt-6 mb-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          icon={BriefcaseBusiness}
          iconBg="bg-[#EFF5FF]"
          iconColor="text-[#2166E8]"
          label="Total Offers"
          value={totalOffers}
        />
        <StatCard
          icon={Send}
          iconBg="bg-[#EDFAF4]"
          iconColor="text-[#00A66A]"
          label="Offer Sent"
          value={String(offerSent).padStart(2, "0")}
        />
        <StatCard
          icon={Users}
          iconBg="bg-[#FAF1FF]"
          iconColor="text-[#B000FF]"
          label="Onboarding"
          value={String(onboarding).padStart(2, "0")}
        />
        <StatCard
          icon={Hourglass}
          iconBg="bg-[#FFF9E9]"
          iconColor="text-[#F59E00]"
          label="Pending"
          value={String(pending).padStart(2, "0")}
        />
      </div>

      {statsError && (
        <p className="mb-4 text-[12px] text-[#EF1B23]">{statsError}</p>
      )}

      {/* MAIN TABLE CARD */}
      <div className="w-full overflow-hidden rounded-[18px] bg-white shadow-sm">
        {/* TOP FILTER BAR */}
        <div className="flex flex-col gap-3 border-b border-[#E8EDF5] px-4 py-5 sm:px-6 sm:py-6 xl:flex-row xl:items-center xl:justify-between">
          {/* Search */}
          <div className="relative w-full xl:w-[355px] xl:shrink-0">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8EA0BB]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by name, role, department or email..."
              className="h-[42px] w-full rounded-[10px] border border-[#D8E1EF] bg-white pl-10 pr-4 text-[13px] text-[#26364D] outline-none placeholder:text-[#9AAAC0] focus:border-[#2166E8] sm:text-[14px]"
            />
          </div>

          {/* FILTER CONTROLS */}
          <div className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:items-center sm:gap-3">
            {/* Filter */}
            <div
              className="relative w-full sm:min-w-[130px] xl:w-[130px]"
              ref={filterRef}
            >
              <button
                type="button"
                onClick={() => {
                  setIsFilterOpen((prev) => !prev);
                  setIsStatusOpen(false);
                }}
                className="flex h-[42px] w-full items-center justify-between rounded-[10px] border border-[#D8E1EF] bg-white px-2.5 text-[12.5px] font-medium text-[#34445C] outline-none focus:border-[#2166E8] sm:px-3.5 sm:text-[14px]"
              >
                <span className="truncate">
                  {typeFilter === "All" || typeFilter === "Filter"
                    ? "Filter"
                    : typeFilter}
                </span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-[#34445C] transition-transform duration-200 ${
                    isFilterOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isFilterOpen && (
                <div className="absolute left-0 top-[calc(100%+6px)] z-50 w-[165px] overflow-hidden rounded-[16px] border border-[#D8E1EF] bg-white shadow-xl sm:w-[185px]">
                  <div className="border-b border-[#D8E1EF] bg-white px-4 py-3">
                    <span className="text-[14px] font-bold text-[#18253A]">
                      Filter
                    </span>
                  </div>
                  <div className="space-y-2.5 bg-white p-3 sm:space-y-3 sm:p-4">
                    {TYPE_FILTER_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          handleTypeChange(option);
                          setIsFilterOpen(false);
                        }}
                        className={`block w-full text-left text-[13px] transition hover:opacity-75 ${
                          option === "All"
                            ? "font-bold text-[#18253A]"
                            : "font-semibold text-[#34445C]"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Status */}
            <div
              className="relative w-full sm:min-w-[130px] xl:w-[130px]"
              ref={statusRef}
            >
              <button
                type="button"
                onClick={() => {
                  setIsStatusOpen((prev) => !prev);
                  setIsFilterOpen(false);
                }}
                className="flex h-[42px] w-full items-center justify-between rounded-[10px] border border-[#D8E1EF] bg-white px-2.5 text-[12.5px] font-medium text-[#34445C] outline-none focus:border-[#2166E8] sm:px-3.5 sm:text-[14px]"
              >
                <span className="truncate">
                  {statusFilter === "Status" ? "Status" : statusFilter}
                </span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-[#34445C] transition-transform duration-200 ${
                    isStatusOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isStatusOpen && (
                <div className="absolute left-0 top-[calc(100%+6px)] z-50 w-[165px] overflow-hidden rounded-[16px] border border-[#D8E1EF] bg-white shadow-xl sm:w-[185px]">
                  <div className="border-b border-[#D8E1EF] bg-white px-4 py-3">
                    <span className="text-[14px] font-bold text-[#18253A]">
                      Status
                    </span>
                  </div>
                  <div className="space-y-2.5 bg-white p-3 sm:space-y-3 sm:p-4">
                    {STATUS_FILTER_OPTIONS.map(({ label, value, className }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => {
                          handleStatusChange(value);
                          setIsStatusOpen(false);
                        }}
                        className={`block w-full text-left text-[13px] transition hover:opacity-75 ${className}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Export */}
            <button
              type="button"
              onClick={exportCSV}
              className="flex h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#D8E1EF] bg-white px-2 text-[12px] font-medium text-[#145BE7] transition hover:bg-[#F4F8FF] sm:px-4 sm:text-[14px] xl:w-[140px]"
            >
              <Download size={16} className="shrink-0" />
              <span className="truncate">Export CSV</span>
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="w-full overflow-x-auto">
          <table className="w-full table-fixed border-collapse md:min-w-[1050px] md:table-auto">
            <thead>
              <tr className="h-[54px] bg-[#F7F9FC]">
                <th className="w-[52px] px-2 text-left text-[10px] font-bold uppercase tracking-[0.4px] text-[#657995] sm:px-4 sm:text-[11px]">
                  S.NO.
                </th>
                <th className="w-[50%] px-2 text-left text-[10px] font-bold uppercase tracking-[0.4px] text-[#657995] sm:px-4 sm:text-[11px] md:w-auto">
                  CANDIDATE
                </th>
                <th className="w-[38%] px-2 text-left text-[10px] font-bold uppercase tracking-[0.4px] text-[#657995] sm:px-4 sm:text-[11px] md:w-auto">
                  ROLE
                </th>
                <th className="hidden px-4 text-left text-[11px] font-bold uppercase tracking-[0.5px] text-[#657995] md:table-cell">
                  DEPARTMENT
                </th>
                <th className="hidden px-4 text-left text-[11px] font-bold uppercase tracking-[0.5px] text-[#657995] md:table-cell">
                  COMPENSATION
                </th>
                <th className="hidden px-4 text-left text-[11px] font-bold uppercase tracking-[0.5px] text-[#657995] md:table-cell">
                  STATUS
                </th>
                <th className="hidden px-4 text-left text-[11px] font-bold uppercase tracking-[0.5px] text-[#657995] md:table-cell">
                  TARGET DOJ
                </th>
                <th className="hidden px-4 text-left text-[11px] font-bold uppercase tracking-[0.5px] text-[#657995] md:table-cell">
                  ACTIONS
                </th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td
                    colSpan="8"
                    className="h-[180px] text-center text-[14px] text-[#7C8DA5]"
                  >
                    Loading offers...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td
                    colSpan="8"
                    className="h-[180px] text-center text-[14px] text-[#EF1B23]"
                  >
                    {error}
                  </td>
                </tr>
              )}

              {!loading &&
                !error &&
                visibleCandidates.map((candidate) => (
                  <tr
                    key={candidate.rowKey}
                    className="h-[56px] border-t border-[#E9EEF5] transition hover:bg-[#F9FBFF] md:h-[56px]"
                  >
                    <td className="px-2 text-[11px] text-[#526783] sm:px-4 sm:text-[13px]">
                      {String(candidate.serialNo).padStart(2, "0")}
                    </td>

                    <td className="px-2 sm:px-4">
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-bold leading-[16px] text-[#18253A] sm:text-[13px] sm:leading-[18px]">
                          {candidate.name}
                        </p>
                        <p className="truncate text-[8px] leading-[13px] text-[#9AAAC0] sm:text-[10px] sm:leading-[15px]">
                          {candidate.email}
                        </p>
                      </div>
                    </td>

                    <td className="px-2 text-[10px] leading-[15px] text-[#526783] sm:px-4 sm:text-[13px] sm:leading-[18px]">
                      <span className="line-clamp-2">{candidate.role}</span>
                    </td>

                    <td className="hidden px-4 text-[13px] text-[#526783] md:table-cell">
                      {candidate.department}
                    </td>

                    <td className="hidden whitespace-nowrap px-4 text-[13px] font-medium text-[#18253A] md:table-cell">
                      {candidate.compensation}
                    </td>

                    <td className="hidden px-4 md:table-cell">
                      <span
                        className={`text-[13px] font-bold ${
                          statusStyles[candidate.status] || "text-[#526783]"
                        }`}
                      >
                        {candidate.status}
                      </span>
                    </td>

                    <td className="hidden whitespace-nowrap px-4 text-[13px] text-[#526783] md:table-cell">
                      {candidate.doj}
                    </td>

                    <td className="hidden px-4 md:table-cell">
                      <div className="flex items-center gap-2">
                    <button
  type="button"
  onClick={() => {
    if (candidate.status === "Rejected") {
      toast.success("Notification sent successfully");
    } else {
      setSelectedCandidate(candidate);
    }
  }}
  className={`h-[32px] min-w-[107px] cursor-pointer rounded-[9px] px-4 text-[12px] font-semibold text-white shadow-sm transition ${
    candidate.status === "Rejected"
      ? "bg-gradient-to-r from-[#DC2626] to-[#EF1B23] hover:from-[#B91C1C] hover:to-[#DC2626]"
      : "bg-gradient-to-r from-[#0646C8] to-[#0068F5] hover:from-[#053DAE] hover:to-[#0058D5]"
  }`}
>
  {candidate.status === "Rejected" ? "Notify" : "Send Offer"}
</button>

                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenu(
                                openMenu === candidate.rowKey
                                  ? null
                                  : candidate.rowKey
                              )
                            }
                            className="flex h-[27px] w-[27px] items-center justify-center rounded-[5px] border border-[#D9E2EF] bg-white text-[#7890AD] hover:bg-[#F5F8FC]"
                          >
                            <MoreVertical size={15} />
                          </button>

                       {openMenu === candidate.rowKey && (
  <div className="absolute right-0 top-[34px] z-20 w-[165px] rounded-[9px] border border-[#E0E6EF] bg-white p-1 shadow-lg">
    <button
  type="button"
  onClick={() => {
    setViewCandidate(candidate);
    setOpenMenu(null);
  }}
  className="w-full whitespace-nowrap rounded-md px-3 py-2 text-left text-[12px] cursor-pointer text-[#34445C] hover:bg-[#F4F7FC]"
>
  View Candidate
</button>
<div className="relative">
  <button
    type="button"
    onClick={() =>
      setOpenStatusMenu(
        openStatusMenu === candidate.rowKey ? null : candidate.rowKey
      )
    }
    className="flex w-full items-center justify-between whitespace-nowrap rounded-md px-3 py-2 text-left text-[12px] text-[#34445C] hover:bg-[#F4F7FC]"
  >
    <span>Change Status</span>
    <ChevronRight size={14} />
  </button>

  {openStatusMenu === candidate.rowKey && (
    <div className="absolute right-full top-0 mr-1 z-30 w-[165px] rounded-[9px] border border-[#E0E6EF] bg-white p-1 shadow-lg">
      {Object.entries(STATUS_LABELS).map(([value, label]) => (
        <button
          key={value}
          type="button"
          onClick={() => {
            console.log("Change status:", candidate.id, value);
            setOpenStatusMenu(null);
            setOpenMenu(null);
          }}
          className={`w-full rounded-md px-3 py-2 text-left text-[12px] hover:bg-[#F4F7FC] ${
            statusStyles[label] || "text-[#34445C]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )}
</div>

    <button
      type="button"
      onClick={() => {
        handleViewDetails(candidate);
      }}
      className="w-full whitespace-nowrap rounded-md px-3 py-2 text-left text-[12px] text-[#34445C] hover:bg-[#F4F7FC]"
    >
      View Details
    </button>
  </div>
)}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && !error && visibleCandidates.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="h-[180px] text-center text-[14px] text-[#7C8DA5]"
                  >
                    {debouncedSearch ||
                    statusFilter !== "Status" ||
                    typeFilter !== "All"
                      ? "No candidates match the selected filters."
                      : "No offers found from the API."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="border-t border-[#E9EEF5] px-4 py-4 sm:px-5 sm:py-3">
          {/* Mobile */}
          <div className="flex flex-col items-center gap-4 sm:hidden">
            <p className="w-full text-center text-[12px] text-[#526783]">
              Showing {totalCandidates === 0 ? 0 : startIndex + 1} to{" "}
              {Math.min(startIndex + candidates.length, totalCandidates)} of{" "}
              {totalCandidates} candidates
            </p>

            <div className="flex items-center justify-center gap-3">
              <PaginationControls
                safeCurrentPage={safeCurrentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
                maxVisiblePages={3}
                buttonSize="h-[34px] w-[34px] rounded-[5px] border"
                borderClass="rounded-[5px] border"
              />
            </div>

            <RowsPerPageSelect
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleRowsPerPageChange}
              heightClass="h-[34px]"
            />
          </div>

          {/* Desktop */}
          <div className="hidden min-h-[58px] items-center justify-between sm:flex">
            <p className="text-[12px] text-[#526783]">
              Showing {totalCandidates === 0 ? 0 : startIndex + 1} to{" "}
              {Math.min(startIndex + candidates.length, totalCandidates)} of{" "}
              {totalCandidates} candidates
            </p>

            <div className="flex items-center gap-2">
              <PaginationControls
                safeCurrentPage={safeCurrentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
                maxVisiblePages={4}
                buttonSize="h-[32px] w-[32px] rounded-[4px]"
                borderClass="rounded-[4px] border"
              />

              <div className="ml-4">
                <RowsPerPageSelect
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  heightClass="h-[32px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEND OFFER MODAL */}
      {selectedCandidate && (
        <SendOfferModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}

      {/* OFFER DETAILS MODAL */}
      {(offerDetailsLoading || offerDetailsError || selectedOfferDetails) && (
       <div
  className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
  role="presentation"
>
  <div
    className="relative max-h-[90vh] w-full max-w-[700px] overflow-hidden rounded-[18px] bg-white shadow-2xl"
  >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8EDF5] px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-[18px] font-bold text-[#18253A]">
                  Offer Details
                </h2>
                <p className="mt-1 text-[12px] text-[#8A9DBB]">
                  Complete information for this offer
                </p>
              </div>

              <button
                type="button"
                disabled={offerDetailsLoading}
                onClick={() => {
                  setSelectedOfferDetails(null);
                  setOfferDetailsError("");
                }}
                className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] border border-[#DCE4EF] text-[#657995] transition hover:bg-[#F4F7FC] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <X size={17} />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[calc(90vh-80px)] overflow-y-auto p-5 sm:p-6">
              {offerDetailsLoading && (
                <div className="flex min-h-[250px] items-center justify-center">
                  <p className="text-[14px] text-[#7C8DA5]">
                    Loading offer details...
                  </p>
                </div>
              )}

              {!offerDetailsLoading && offerDetailsError && (
                <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
                  <p className="text-[14px] text-[#EF1B23]">
                    {offerDetailsError}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOfferDetails(null);
                      setOfferDetailsError("");
                    }}
                    className="mt-4 rounded-[8px] border border-[#D8E1EF] px-4 py-2 text-[12px] font-semibold text-[#34445C] hover:bg-[#F4F7FC]"
                  >
                    Close
                  </button>
                </div>
              )}

              {!offerDetailsLoading &&
                !offerDetailsError &&
                selectedOfferDetails && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-[12px] border border-[#E4EAF3] bg-[#F8FAFD] p-4">
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Candidate
                        </p>
                        <p className="mt-1 text-[14px] font-bold text-[#18253A]">
                          {selectedOfferDetails.candidateName ?? "N/A"}
                        </p>
                        <p className="mt-1 break-all text-[12px] text-[#7C8DA5]">
                          {selectedOfferDetails.candidateEmail ?? "N/A"}
                        </p>
                      </div>

                      <div className="rounded-[12px] border border-[#E4EAF3] bg-[#F8FAFD] p-4">
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Status
                        </p>
                        <p
                          className={`mt-1 text-[14px] font-bold ${
                            statusStyles[
                              statusLabel(selectedOfferDetails.status)
                            ] || "text-[#526783]"
                          }`}
                        >
                          {statusLabel(selectedOfferDetails.status)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Role
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#34445C]">
                          {selectedOfferDetails.role ?? "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Department
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#34445C]">
                          {selectedOfferDetails.department ?? "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Compensation
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#18253A]">
                          {selectedOfferDetails.displayCompensation ??
                            selectedOfferDetails.compensation ??
                            "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Compensation Type
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#34445C]">
                          {selectedOfferDetails.compensationType ?? "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Offer Type
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#34445C]">
                          {selectedOfferDetails.offerType ?? "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Target DOJ
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#34445C]">
                          {selectedOfferDetails.targetDoj ?? "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          Company
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#34445C]">
                          {selectedOfferDetails.companyName ?? "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#8A9DBB]">
                          WhatsApp Number
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#34445C]">
                          {selectedOfferDetails.candidateWhatsAppNumber ?? "N/A"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-[#8A9DBB]">
                        Email Subject
                      </p>
                      <div className="mt-1 rounded-[10px] border border-[#E4EAF3] bg-white p-3">
                        <p className="break-words text-[13px] text-[#34445C]">
                          {selectedOfferDetails.emailSubject || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-[#8A9DBB]">
                        Offer Email
                      </p>
                      <div className="mt-1 rounded-[10px] border border-[#E4EAF3] bg-[#F8FAFD] p-4">
                        <p className="whitespace-pre-wrap break-words text-[13px] leading-6 text-[#34445C]">
                          {selectedOfferDetails.emailHtml
                            ? stripHtmlToText(
                                selectedOfferDetails.emailHtml
                              ) || "N/A"
                            : toDisplayValue(selectedOfferDetails.emailText)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {[
                        ["Email Sent At", selectedOfferDetails.emailSentAt],
                        ["Created At", selectedOfferDetails.createdAt],
                        ["Updated At", selectedOfferDetails.updatedAt],
                        ["Accepted At", selectedOfferDetails.acceptedAt],
                        ["Rejected At", selectedOfferDetails.rejectedAt],
                        ["Reminder Sent At", selectedOfferDetails.reminderSentAt],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <p className="text-[11px] font-medium text-[#8A9DBB]">
                            {label}
                          </p>
                          <p className="mt-1 text-[12px] text-[#526783]">
                            {formatDetailDate(value)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
      {viewCandidate && (
  <CandidateProfilePanel
    candidate={viewCandidate}
    onClose={() => setViewCandidate(null)}
  />
)}
    </div>
  );
};

export default OffersOnboarding;