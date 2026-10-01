import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { mockJobDetailsData } from "../Jobs/JobDetails/MockJobDetails";
import Loader from "../../../components/Common_ui/Loader/Loader";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Plus,
} from "lucide-react";

// Number of listings displayed on each page
const ITEMS_PER_PAGE = 10;

// Status styles
const statusStyles = {
  "Under Review": {
    background: "bg-indigo-50",
    text: "text-indigo-600",
  },

  Onhold: {
    background: "bg-orange-50",
    text: "text-orange-500",
  },

  Accepted: {
    background: "bg-emerald-50",
    text: "text-emerald-600",
  },

  Published: {
    background: "bg-emerald-50",
    text: "text-emerald-600",
  },

  Draft: {
    background: "bg-gray-100",
    text: "text-gray-600",
  },

  Closed: {
    background: "bg-rose-50",
    text: "text-rose-600",
  },

  Expired: {
    background: "bg-rose-50",
    text: "text-rose-600",
  },

  Rejected: {
    background: "bg-red-50",
    text: "text-red-500",
  },
};

// Status dropdown options
const statusOptions = [
  {
    value: "All",
    label: "ALL",
    color: "text-slate-800",
    hover: "hover:bg-slate-50",
  },
  {
    value: "Under Review",
    label: "Under Review",
    color: "text-indigo-600",
    hover: "hover:bg-indigo-50",
  },
  {
    value: "Accepted",
    label: "Accepted / Published",
    color: "text-emerald-600",
    hover: "hover:bg-emerald-50",
  },
  {
    value: "Onhold",
    label: "On Hold",
    color: "text-orange-500",
    hover: "hover:bg-orange-50",
  },
  {
    value: "Draft",
    label: "Draft",
    color: "text-gray-600",
    hover: "hover:bg-gray-50",
  },
  {
    value: "Expired",
    label: "Expired",
    color: "text-rose-600",
    hover: "hover:bg-rose-50",
  },
  {
    value: "Rejected",
    label: "Rejected",
    color: "text-red-600",
    hover: "hover:bg-red-50",
  },
];

// Table heading styles
const tableHeadingClass = `
  whitespace-nowrap
  px-4
  py-3
  text-left
  text-sm
  font-semibold
  uppercase
  tracking-[0.04em]
  text-slate-500
  sm:px-5
`;

const ListingsTable = ({
  listings = [],
  loading = false,
  selectedStatus: propSelectedStatus,
  onStatusChange: propOnStatusChange,
  currentPage: propCurrentPage,
  totalPages: propTotalPages,
  totalListings: propTotalListings,
  onPageChange: propOnPageChange,
  newOpportunityPath = "/recruiter/post-job",
  listingDetailsPath = "/recruiter/jobs/details",
}) => {
  // React Router navigation
  const navigate = useNavigate();

  // Local state fallbacks
  const [localSelectedStatus, setLocalSelectedStatus] = useState("All");
  const [localCurrentPage, setLocalCurrentPage] = useState(1);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const selectedStatus = propSelectedStatus !== undefined ? propSelectedStatus : localSelectedStatus;
  const currentPage = propCurrentPage !== undefined ? propCurrentPage : localCurrentPage;

  // ---------------------------------------------------------
  // NEW OPENING NAVIGATION
  // ---------------------------------------------------------
  const handleNewOpening = () => {
    navigate(newOpportunityPath);
  };

  // ---------------------------------------------------------
  // LISTING DETAILS NAVIGATION
  // ---------------------------------------------------------
  const handleListingClick = (listing) => {
    const rawJobData = listing.rawJob || {
      id: listing.id,
      title: listing.jobTitle,
      datePosted: listing.datePosted,
    };

    if (listing.isInternship) {
      navigate(listingDetailsPath, {
        state: {
          internshipData: rawJobData,
          internshipId: listing.id || listing._id,
        },
      });
    } else {
      navigate(listingDetailsPath, {
        state: {
          jobData: rawJobData,
          jobId: listing.id || listing._id,
        },
      });
    }
  };

  // ---------------------------------------------------------
  // STATUS FILTER
  // ---------------------------------------------------------
  const filteredListings = useMemo(() => {
    if (selectedStatus === "All") {
      return listings;
    }
    return listings.filter((listing) => {
      if (selectedStatus === "Accepted" && (listing.status === "Published" || listing.status === "Accepted")) return true;
      if (selectedStatus === "Published" && (listing.status === "Accepted" || listing.status === "Published")) return true;
      if (selectedStatus === "Closed" && (listing.status === "Closed" || listing.rawStatus === "CLOSED" || listing.rawStatus === "EXPIRED")) return true;
      return listing.status === selectedStatus || listing.rawStatus === selectedStatus;
    });
  }, [listings, selectedStatus]);

  // ---------------------------------------------------------
  // PAGINATION
  // ---------------------------------------------------------
  const totalPages = propTotalPages !== undefined
    ? propTotalPages
    : Math.max(1, Math.ceil(filteredListings.length / ITEMS_PER_PAGE));

  const currentListings = useMemo(() => {
    if (propCurrentPage !== undefined) return listings;
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredListings.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredListings, currentPage, propCurrentPage, listings]);

  // ---------------------------------------------------------
  // STATUS CHANGE
  // ---------------------------------------------------------
  const handleStatusChange = (status) => {
    if (propOnStatusChange) {
      propOnStatusChange(status);
    } else {
      setLocalSelectedStatus(status);
      setLocalCurrentPage(1);
    }
    setIsStatusOpen(false);
  };

  // ---------------------------------------------------------
  // PREVIOUS PAGE
  // ---------------------------------------------------------
  const handlePrevious = () => {
    const prev = Math.max(currentPage - 1, 1);
    if (propOnPageChange) {
      propOnPageChange(prev);
    } else {
      setLocalCurrentPage(prev);
    }
  };

  // ---------------------------------------------------------
  // NEXT PAGE
  // ---------------------------------------------------------
  const handleNext = () => {
    const next = Math.min(currentPage + 1, totalPages);
    if (propOnPageChange) {
      propOnPageChange(next);
    } else {
      setLocalCurrentPage(next);
    }
  };

  const displayedCount = currentListings.length;
  const totalCount = propTotalListings !== undefined ? propTotalListings : filteredListings.length;

  return (
    <section
      className="
        w-full
        min-w-0
        overflow-visible
        rounded-[0.9375rem]
        border
        border-slate-200
        bg-white
      "
    >
      {/* =====================================================
          HEADER
          ===================================================== */}
      <div
        className="
          flex
          flex-col
          gap-4
          border-b
          border-slate-200
          px-4
          py-4
          sm:px-6
          sm:py-5
          lg:flex-row
          lg:items-center
        "
      >
        {/* Title */}
        <div className="min-w-0">
          <h2
            className="
              text-base
              font-semibold
              text-slate-900
              sm:text-lg
            "
          >
            My Listings
          </h2>

          <p
            className="
              mt-0.5
              text-sm
              text-slate-500
              sm:text-sm
            "
          >
            Showing {displayedCount} of {filteredListings.length} listings
          </p>
        </div>

        {/* Header actions */}
        <div
          className="
            flex
            w-full
            items-center
            gap-2
            sm:w-auto
            sm:gap-3
            lg:ml-auto
          "
        >
          {/* =================================================
              STATUS DROPDOWN
              ================================================= */}
          <div className="relative flex-1 sm:flex-none">
            <button
              type="button"
              onClick={() =>
                setIsStatusOpen((open) => !open)
              }
              className="
                inline-flex
                h-10
                w-full
                items-center
                justify-center
                gap-1.5
                rounded-[0.9375rem]
                border
                border-slate-300
                bg-white
                px-3
                text-xs
                font-normal
                text-slate-500
                transition
                hover:border-slate-400
                focus:outline-none
                focus:ring-2
                focus:ring-indigo-100
                sm:w-auto
                sm:px-4
                sm:text-sm
              "
              aria-expanded={isStatusOpen}
              aria-haspopup="listbox"
            >
              <span>
                {selectedStatus === "All"
                  ? "Status"
                  : statusOptions.find((opt) => opt.value === selectedStatus)?.label || "Status"}
              </span>

              <ChevronDown
                className={`
                  size-3.5
                  transition-transform
                  ${
                    isStatusOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />
            </button>

            {/* Status dropdown */}
            {isStatusOpen && (
              <div
                className="
                  absolute
                  left-0
                  top-[calc(100%+0.25rem)]
                  z-[100]
                  w-64
                  overflow-hidden
                  rounded-[0.9375rem]
                  border
                  border-slate-700
                  bg-white
                  shadow-[0_0.5rem_1.5rem_rgba(15,23,42,0.15)]
                  sm:w-68
                "
              >
                {/* Dropdown heading */}
                <div
                  className="
                    flex
                    h-12
                    items-center
                    gap-3
                    border-b
                    border-slate-300
                    px-4
                  "
                >
                  <ChevronDown
                    className="
                      size-3.5
                      rotate-180
                      text-slate-400
                    "
                  />

                  <span
                    className="
                      text-sm
                      font-normal
                      text-slate-800
                    "
                  >
                    Status
                  </span>
                </div>

                {/* Options */}
                <div className="py-2">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        handleStatusChange(option.value)
                      }
                      className={`
                        flex
                        w-full
                        items-center
                        px-4
                        py-2.5
                        text-left
                        text-sm
                        font-normal
                        transition
                        ${option.color}
                        ${option.hover}
                      `}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* =================================================
              NEW OPENING BUTTON
              ================================================= */}
          <button
            type="button"
            onClick={handleNewOpening}
            className="
              inline-flex
              h-10
              flex-1
              items-center
              justify-center
              gap-2
              rounded-[0.9375rem]
              bg-gradient-to-r
              from-[#003996]
              to-[#005DF6]
              px-3
              text-xs
              font-medium
              text-white
              shadow-sm
              transition
              hover:from-blue-700
              hover:to-indigo-700
              focus:outline-none
              focus:ring-2
              focus:ring-indigo-200
              active:scale-[0.98]
              sm:flex-none
              sm:px-4
              sm:text-sm
            "
          >
            <Plus className="size-4" />

            New Opening
          </button>
        </div>
      </div>

      {/* =====================================================
          TABLE
          ===================================================== */}
      <div className="w-full overflow-x-auto">
        <table
          className="
            w-full
            min-w-[48rem]
            border-collapse
          "
        >
          {/* Table heading */}
          <thead>
            <tr>
              <th className={tableHeadingClass}>
                S.NO
              </th>

              <th className={tableHeadingClass}>
                {newOpportunityPath?.includes("internship") ? "Internship Title" : "Job Title"}
              </th>

              <th className={tableHeadingClass}>
                Status
              </th>

              <th className={tableHeadingClass}>
                Views
              </th>

              <th className={tableHeadingClass}>
                Date Posted
              </th>
            </tr>
          </thead>

          {/* Table body */}
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="px-5 py-12 text-center">
                  <Loader size="medium" text="Loading listings..." />
                </td>
              </tr>
            ) : currentListings.length > 0 ? (
              currentListings.map((listing, index) => {
                const status =
                  statusStyles[listing.status];

                return (
                  <tr
                    key={listing.id}
                    onClick={() => handleListingClick(listing)}
                    className=" font-bold
                      border-b
                      border-slate-100
                      last:border-b-0
                      cursor-pointer
                      hover:bg-slate-50/50
                      transition-colors
                    "
                  >
                    {/* S.NO */}
                    <td
                      className="
                        whitespace-nowrap
                        px-4
                        py-4
                        text-sm
                        text-slate-500
                        sm:px-5
                      "
                    >
                      {(currentPage - 1) *
                        ITEMS_PER_PAGE +
                        index +
                        1}
                    </td>

                    {/* JOB TITLE */}
                    <td
                      className="
                        whitespace-nowrap
                        px-4
                        py-4
                        text-sm
                        font-medium
                        text-slate-800
                        sm:px-5
                      "
                    >
                      <span className="font-extrabold text-slate-800">
                        {listing.jobTitle}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td
                      className="
                        whitespace-nowrap
                        px-4
                        py-4
                        sm:px-5
                      "
                    >
                      <span
                        className={`
                          inline-flex
                          items-center
                          rounded-full
                          px-3
                          py-1
                          text-sm
                          font-medium
                          ${
                            status?.background ??
                            "bg-slate-100"
                          }
                          ${
                            status?.text ??
                            "text-slate-600"
                          }
                        `}
                      >
                        {listing.status}
                      </span>
                    </td>

                    {/* VIEWS */}
                    <td
                      className="
                        whitespace-nowrap
                        px-4
                        py-4
                        text-sm
                        text-slate-600
                        sm:px-5
                      "
                    >
                      <span
                        className="
                          inline-flex
                          items-center
                          gap-1.5
                        "
                      >
                        <Eye
                          className="
                            size-3.5
                            text-slate-500
                          "
                          strokeWidth={1.7}
                        />

                        {listing.views}
                      </span>
                    </td>

                    {/* DATE POSTED */}
                    <td
                      className="
                        whitespace-nowrap
                        px-4
                        py-4
                        text-sm
                        text-slate-600
                        sm:px-5
                      "
                    >
                      {listing.datePosted}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="
                    px-5
                    py-12
                    text-center
                    text-sm
                    text-slate-500
                  "
                >
                  No listings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* =====================================================
          PAGINATION
          ===================================================== */}
      <div
        className="
          flex
          flex-col
          items-center
          justify-center
          gap-3
          border-t
          border-slate-200
          px-4
          py-3
          sm:flex-row
          sm:justify-between
          sm:px-6
        "
      >
        {/* Count */}
        <p
          className="
            whitespace-nowrap
            text-sm
            text-slate-500
            sm:text-base
          "
        >
          Showing {displayedCount} of{" "}
          {filteredListings.length} Listings
        </p>

        {/* Pagination controls */}
        <div
          className="
            flex
            items-center
            gap-2
            sm:mr-12
          "
        >
          {/* Previous */}
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="
              inline-flex
              size-8
              items-center
              justify-center
              text-slate-300
              transition
              hover:text-slate-500
              disabled:cursor-not-allowed
              disabled:text-slate-300
            "
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </button>

          {/* Current page */}
          <span
            className="
              inline-flex
              size-8
              items-center
              justify-center
              rounded-[0.625rem]
              bg-blue-600
              text-sm
              font-medium
              text-white
            "
          >
            {currentPage}
          </span>

          {/* Next */}
          <button
            type="button"
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="
              inline-flex
              size-8
              items-center
              justify-center
              text-slate-300
              transition
              hover:text-slate-500
              disabled:cursor-not-allowed
              disabled:text-slate-300
            "
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </button>

          <span
            className="
              ml-1
              text-sm
              text-slate-500
            "
          >
            / {totalPages}
          </span>
        </div>
      </div>
    </section>
  );
};

export default ListingsTable;