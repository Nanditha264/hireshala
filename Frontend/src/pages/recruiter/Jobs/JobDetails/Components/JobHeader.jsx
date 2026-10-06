
import { ArrowLeft } from "lucide-react";
import remoteLocationIcon from "../../../../../assets/images/remote-location.svg";
import hireshalaBuildingIcon from "../../../../../assets/images/hireshala-building-logo.svg";
import editPenIcon from "../../../../../assets/images/edit-pen.svg";
import deleteBinIcon from "../../../../../assets/images/delete-bin.svg";

/**
 *
 *
 * @param {Object} props
 * @param {string} props.title - Job title name
 * @param {string} props.mode - Work mode (e.g. Remote)
 * @param {string} props.company - Company name (e.g. HireShala)
 * @param {Function} [props.onBack] - Handler for back button click
 * @param {Function} [props.onEdit] - Handler for edit button click
 * @param {Function} [props.onDelete] - Handler for delete button click
 */
const noop = () => {
  /* Intentional no-op default handler */
};

const JobHeader = ({
  title = "Front End Development",
  mode = "Remote",
  company = "HireShala",
  location = "",
  datePosted = "",
  status = "",
  onBack = noop,
  onEdit = noop,
  onDelete = noop,
  editLabel = "Edit Job",
  deleteLabel = "Delete Job",
  isEditable = true,
}) => {
  const displayTitle = title || "Front End Development";
  const displayMode = mode || "Remote";
  const displayCompany = company || "HireShala";
  return (
    <header className="w-full space-y-4">
      {/* Back Navigation Button (Desktop Only) */}
      <div className="hidden md:block">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="h-9 px-3 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer text-xs font-medium transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
      </div>

      {/* Main Title & Action Buttons Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Title and Metadata */}
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              {displayTitle}
            </h1>
            {status && (
              <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-md border ${
                status === "Closed" || status === "CLOSED" || status === "EXPIRED" || status === "Expired"
                  ? "bg-rose-50 text-rose-700 border-rose-200"
                  : status === "Accepted" || status === "PUBLISHED"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : status === "Under Review" || status === "UNDER_REVIEW"
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}>
                {status === "CLOSED" || status === "EXPIRED" || status === "Closed" || status === "Expired" ? "Expired" : status}
              </span>
            )}
          </div>

          {/* Subtitle Metadata Container (Remote & HireShala & Date Posted) */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-2">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 font-normal">
              <img src={remoteLocationIcon} alt="Location" className="w-3 h-3 object-contain shrink-0 opacity-70" />
              {displayMode}{location && !displayMode.includes(location) ? ` (${location})` : ""}
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-300 inline-block shrink-0" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 font-normal">
              <img src={hireshalaBuildingIcon} alt="Company" className="w-3 h-3 object-contain shrink-0 opacity-70" />
              {displayCompany}
            </span>
            {datePosted && (
              <>
                <span className="w-1 h-1 rounded-full bg-slate-300 inline-block shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm text-slate-400 font-normal">
                  Posted: {datePosted}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Edit and Delete Actions */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          {/* Edit Job Button */}
          <button
            type="button"
            onClick={isEditable ? onEdit : undefined}
            disabled={!isEditable}
            title={!isEditable ? "Only draft or rejected listings can be edited" : undefined}
            className={`
              flex-1 sm:flex-none
              h-9 px-4 rounded-lg
              flex items-center justify-center gap-1.5
              text-xs sm:text-sm font-medium
              transition-colors
              ${
                isEditable
                  ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed pointer-events-none"
              }
            `}
          >
            <span>{editLabel}</span>
            <img src={editPenIcon} alt="Edit" className={`w-3.5 h-3.5 object-contain shrink-0 ${!isEditable ? "opacity-40" : ""}`} />
          </button>

          {/* Delete Job Button */}
          <button
            type="button"
            onClick={onDelete}
            className="flex-1 sm:flex-none h-9 px-4 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <span>{deleteLabel}</span>
            <img src={deleteBinIcon} alt="Delete" className="w-3.5 h-3.5 object-contain shrink-0" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default JobHeader;
