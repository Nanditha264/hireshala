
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
          className="
            w-[91px]
            h-[38px]
            px-4
            py-2
            rounded-[6px]
            border
            border-[#0E6FFD]
            bg-white/80
            hover:bg-blue-50
            text-[#0E6FFD]
            flex
            items-center
            justify-center
            gap-1.5
            transition-colors
            focus:outline-none
            focus:ring-2
            focus:ring-blue-300
            cursor-pointer
          "
        >
          <ArrowLeft className="w-4 h-4 text-[#0E6FFD]" />
          <span className="w-[33px] h-[20px] font-inter font-medium text-[14px] leading-[20px] tracking-normal text-[#0E6FFD] text-center inline-flex items-center justify-center">
            Back
          </span>
        </button>
      </div>

      {/* Main Title & Action Buttons Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Title and Metadata */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-inter font-semibold text-[24px] leading-[28px] sm:leading-[16px] tracking-normal text-[#000000]">
              {displayTitle}
            </h1>
            {status && (
              <span className={`inline-flex items-center px-3 py-0.5 text-xs font-semibold rounded-full border ${
                status === "Closed" || status === "CLOSED" || status === "EXPIRED" || status === "Expired"
                  ? "bg-rose-50 text-rose-700 border-rose-200"
                  : status === "Accepted" || status === "PUBLISHED"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                  : status === "Under Review" || status === "UNDER_REVIEW"
                  ? "bg-amber-50 text-amber-700 border-amber-300"
                  : "bg-gray-100 text-gray-700 border-gray-300"
              }`}>
                {status === "CLOSED" || status === "EXPIRED" || status === "Closed" || status === "Expired" ? "Expired" : status}
              </span>
            )}
          </div>

          {/* Subtitle Metadata Container (Remote & HireShala & Date Posted) */}
          <div className="flex flex-wrap items-center gap-[12px] sm:gap-[20px] mt-2.5 min-h-[16px]">
            <span className="inline-flex items-center gap-1.5 font-inter font-normal text-[15px] leading-[16px] tracking-normal text-[#64748B]">
              <img src={remoteLocationIcon} alt="Location" className="w-[9px] h-[11px] object-contain shrink-0" />
              {displayMode}{location && !displayMode.includes(location) ? ` (${location})` : ""}
            </span>
            <span className="w-[4px] h-[4px] rounded-full bg-[#64748B] inline-block shrink-0" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 font-inter font-normal text-[15px] leading-[16px] tracking-normal text-[#64748B]">
              <img src={hireshalaBuildingIcon} alt="Company" className="w-[11px] h-[11px] object-contain shrink-0" />
              {displayCompany}
            </span>
            {datePosted && (
              <>
                <span className="w-[4px] h-[4px] rounded-full bg-[#64748B] inline-block shrink-0" aria-hidden="true" />
                <span className="font-inter font-normal text-[14px] leading-[16px] text-[#64748B]">
                  Posted: {datePosted}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Edit and Delete Actions */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Edit Job Button */}
          <button
            type="button"
            onClick={isEditable ? onEdit : undefined}
            disabled={!isEditable}
            title={!isEditable ? "Only draft or rejected listings can be edited" : undefined}
            className={`
              flex-1
              sm:flex-none
              sm:w-auto
              h-[38px]
              px-4
              py-[11px]
              rounded-[12px]
              flex
              items-center
              justify-center
              transition-all
              ${
                isEditable
                  ? "bg-[linear-gradient(180deg,#003996_0%,#005DF6_100%)] hover:opacity-95 text-white active:scale-[0.98] cursor-pointer"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed opacity-60 pointer-events-none"
              }
            `}
          >
            <div className="flex items-center justify-center gap-[6px]">
              <span className={`whitespace-nowrap font-inter font-medium text-[15px] leading-[16px] tracking-normal ${isEditable ? "text-white" : "text-gray-500"}`}>
                {editLabel}
              </span>
              <img src={editPenIcon} alt="Edit" className={`w-[14px] h-[14px] object-contain shrink-0 ${!isEditable ? "opacity-50" : ""}`} />
            </div>
          </button>

          {/* Delete Job Button */}
          <button
            type="button"
            onClick={onDelete}
            className="
              flex-1
              sm:flex-none
              sm:w-auto
              h-[38px]
              px-4
              py-[11px]
              rounded-[12px]
              border
              border-[#E11D48]
              bg-white
              hover:bg-rose-50/50
              text-[#E11D48]
              flex
              items-center
              justify-center
              transition-all
              active:scale-[0.98]
              cursor-pointer
            "
          >
            <div className="flex items-center justify-center gap-[6px]">
              <span className="whitespace-nowrap font-inter font-medium text-[15px] leading-[16px] tracking-normal text-[#E11D48]">
                {deleteLabel}
              </span>
              <img src={deleteBinIcon} alt="Delete" className="w-[14px] h-[14px] object-contain shrink-0" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default JobHeader;
