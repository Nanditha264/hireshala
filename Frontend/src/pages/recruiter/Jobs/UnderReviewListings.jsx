import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Clock, ChevronLeft, ChevronRight, Pencil } from "lucide-react";
import blueLeftArrow from "../../../assets/icons/blue-left-arrow.svg";
import threeDotsIcon from "../../../assets/icons/three-dots.svg";
import deleteBinIcon from "../../../assets/icons/delete-bin.svg";
import { getRecruiterPostedJobs, deleteJob } from "../../../services/recuriter/recruiter-job";
import { getRecruiterPostedInternships, deleteInternship } from "../../../services/recuriter/recruiter-internship";
import Loader from "../../../components/Common_ui/Loader/Loader";

// Table headers configuration
const TABLE_HEADERS = [
  { label: "S.NO.", width: "w-[91px]", align: "left" },
  { label: "TITLE", width: "w-[520px]", align: "left", extraPadding: "pl-6 pr-4" },
  { label: "STATUS", width: "w-[200px]", align: "center" },
  { label: "POSTED ON", width: "w-[180px]", align: "left", extraPadding: "pl-2 pr-4" },
  { label: "Actions", width: "w-[95.44px]", align: "center", srOnly: true },
];

const ActionMenuPopup = ({ isOpen, onClose, onEdit, onDelete, isEditable = false }) => {
  if (!isOpen) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Close action menu"
        className="fixed inset-0 z-40 bg-transparent border-0 cursor-default"
        onClick={onClose}
      />
      <div className="absolute right-[50px] top-[55px] w-[116px] h-[106px] bg-white rounded-[8px] border border-[#F1F5F9] shadow-[0px_2px_8px_-2px_rgba(0,0,0,0.05),0px_4px_20px_-2px_rgba(0,0,0,0.10)] py-[12px] px-[12px] z-50 flex flex-col justify-center gap-1 text-left">
        <button
          type="button"
          disabled={!isEditable}
          title={!isEditable ? "Only draft or rejected listings can be edited" : undefined}
          onClick={isEditable ? onEdit : undefined}
          className={`w-full h-[40px] px-2 flex items-center gap-3 rounded-[6px] ${
            isEditable ? "cursor-pointer hover:bg-slate-50" : "opacity-40 cursor-not-allowed"
          }`}
        >
          <div className="w-[20px] h-[20px] flex items-center justify-center shrink-0">
            <Pencil className={`w-[18px] h-[18px] ${isEditable ? "text-[#111ED4]" : "text-gray-400"}`} />
          </div>
          <span className={`w-[27px] h-[20px] font-inter font-semibold text-[14px] leading-[20px] tracking-normal inline-flex items-center ${isEditable ? "text-[#334155]" : "text-gray-400"}`}>
            Edit
          </span>
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="w-full h-[40px] px-2 flex items-center gap-3 rounded-[6px] cursor-pointer hover:bg-red-50"
        >
          <div className="w-[22px] h-[22px] flex items-center justify-center shrink-0">
            <img src={deleteBinIcon} alt="Delete" className="w-[24px] h-[24px] object-contain scale-110" />
          </div>
          <span className="w-[44px] h-[20px] font-inter font-semibold text-[14px] leading-[20px] tracking-normal text-[#334155] inline-flex items-center">
            Delete
          </span>
        </button>
      </div>
    </>
  );
};

const DeleteModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-[1px] z-50 flex items-center justify-center p-4">
      <div className="w-[221px] md:w-[303px] h-[192px] bg-white rounded-[16px] shadow-[0px_10px_30px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col items-center justify-center text-center p-3 relative animate-in fade-in zoom-in-95 duration-150 gap-[13px] mx-auto">
        <div className="w-[221px] md:w-[303px] h-[10px] bg-[#0A2E8F] absolute top-0 left-0 right-0 rounded-t-[16px]" />

        <div className="w-[48px] h-[48px] bg-[#EAF0F8] rounded-[14px] flex items-center justify-center shrink-0 mx-auto mt-2 p-0">
          <img 
            src={deleteBinIcon} 
            alt="Delete" 
            className="w-[30px] h-[30px] object-contain shrink-0 self-center m-auto translate-x-[5px]" 
          />
        </div>

        <p className="w-full max-w-[280px] h-[40px] font-inter font-normal text-[14px] leading-[20px] tracking-normal text-[#444652] text-center flex items-center justify-center">
          <span className="hidden md:inline">Are you sure you want to delete?</span>
          <span className="flex flex-col items-center justify-center md:hidden">
            <span>Are you sure you want to</span>
            <span>delete?</span>
          </span>
        </p>

        <div className="flex items-center justify-center gap-2.5 w-full pb-0.5">
          <button
            type="button"
            onClick={onConfirm}
            className="w-[80px] h-[30px] rounded-[12px] border border-[#BA1A1A] bg-white font-inter font-semibold text-[12px] leading-[16px] text-[#BA1A1A] hover:bg-red-50 transition cursor-pointer flex items-center justify-center gap-[8px]"
          >
            YES
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-[80px] h-[30px] rounded-[12px] border border-[#8095C9] bg-white font-inter font-semibold text-[12px] leading-[16px] text-[#444652] hover:bg-blue-50/50 transition cursor-pointer flex items-center justify-center gap-[8px]"
          >
            NO
          </button>
        </div>
      </div>
    </div>
  );
};

const TableRow = ({ item, index, isActiveMenu, onToggleMenu, onCloseMenu, onDeleteRequest, onEditRequest, onClick }) => {
  return (
    <tr 
      onClick={onClick}
      className="h-[77.5px] border-b border-gray-100 hover:bg-[#F8FAFC]/60 hover:border-b-2 hover:border-b-[#BFDBFE] transition-all cursor-pointer"
    >
      <td className="w-[91px] px-4 align-middle">
        <span className="font-inter font-medium text-[12px] leading-[16px] tracking-normal text-[#64748B]">
          {index + 1}
        </span>
      </td>

      <td className="w-[520px] pl-6 pr-4 align-middle">
        <div className="font-inter font-medium text-[16px] leading-[24px] tracking-normal text-[#111827] truncate">
          {item.title}
        </div>
        <div className="font-inter font-normal text-[14px] leading-[20px] tracking-normal text-[#6B7280] truncate mt-0.5">
          {item.type || "Full Time"}
        </div>
      </td>

      <td className="w-[200px] px-4 align-middle text-center">
        <div className="inline-flex items-center gap-[6px] rounded-full py-[2px] px-[10px] bg-[#FEF9C3]">
          <Clock size={12} className="text-[#854D0E] shrink-0" />
          <span className="font-inter font-medium text-[12px] leading-[16px] tracking-normal text-[#854D0E] whitespace-nowrap">
            {item.status}
          </span>
        </div>
      </td>

      <td className="w-[180px] pl-2 pr-4 align-middle">
        <div className="w-full flex items-center justify-start">
          <span className="whitespace-nowrap font-inter font-normal text-[14px] leading-[20px] tracking-normal text-[#6B7280]">
            {item.date}
          </span>
        </div>
      </td>

      <td className="w-[95.44px] pt-[26px] pr-[110px] pb-[30.5px] pl-[12px] align-middle text-right relative">
        <div className="w-full flex items-center justify-end">
          <button 
            type="button" 
            onClick={(e) => {
              e.stopPropagation();
              onToggleMenu();
            }}
            className="w-[36px] h-[36px] cursor-pointer flex items-center justify-center hover:bg-slate-100 rounded-full"
          >
            <img src={threeDotsIcon} alt="Options" className="w-[20px] h-[20px] object-contain shrink-0" />
          </button>
        </div>

        <ActionMenuPopup
          isOpen={isActiveMenu}
          onClose={onCloseMenu}
          isEditable={["DRAFT", "REJECT", "REJECTED"].includes(String(item.status || item.rawStatus || "").toUpperCase())}
          onEdit={() => {
            onCloseMenu();
            onEditRequest(item);
          }}
          onDelete={(e) => {
            e.stopPropagation();
            onDeleteRequest(item);
          }}
        />
      </td>
    </tr>
  );
};

export default function UnderReviewListings({ listType = "jobs" }) {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [deleteModalItem, setDeleteModalItem] = useState(null);

  const fetchUnderReviewListings = useCallback(async () => {
    setLoading(true);
    let res;
    if (listType === "internships") {
      res = await getRecruiterPostedInternships({
        page: currentPage,
        limit: 10,
        status: "UNDER_REVIEW",
      });
    } else {
      res = await getRecruiterPostedJobs({
        page: currentPage,
        limit: 10,
        status: "UNDER_REVIEW",
      });
    }

    if (res.success && res.data?.data) {
      const items = res.data.data.jobs || res.data.data.internships || [];
      const pag = res.data.data.pagination || {};

      const formatted = items.map((j) => ({
        id: j._id,
        _id: j._id,
        title: j.title,
        type: j.employmentType === "CONTRACT" ? "Contract" : "Full Time",
        status: "Under Review",
        date: j.createdAt ? new Date(j.createdAt).toISOString().split("T")[0] : "N/A",
        rawJob: j,
      }));

      setListings(formatted);
      setTotalPages(pag.totalPages || 1);
    } else {
      setListings([]);
    }
    setLoading(false);
  }, [currentPage, listType]);

  useEffect(() => {
    fetchUnderReviewListings();
  }, [fetchUnderReviewListings]);

  const handleModalClose = () => {
    setDeleteModalItem(null);
    setActiveMenuId(null);
  };

  const handleConfirmDelete = async () => {
    if (deleteModalItem) {
      const targetId = deleteModalItem._id || deleteModalItem.id;
      const isIntern = listType === "internships" || Boolean(deleteModalItem.rawJob?.stipend || deleteModalItem.rawJob?.internshipDuration);
      let res = isIntern ? await deleteInternship(targetId) : await deleteJob(targetId);

      if (!res?.success) {
        res = isIntern ? await deleteJob(targetId) : await deleteInternship(targetId);
      }

      if (res?.success) {
        toast.success("Listing deleted successfully!");
        handleModalClose();
        fetchUnderReviewListings();
      } else {
        toast.error(res?.message || "Failed to delete item.");
      }
    }
  };

  return (
    <div className="-m-4 md:-m-6 p-4 md:p-6 bg-white min-h-full space-y-5 md:space-y-6 font-inter relative">
      <div className="hidden md:block">
        <button 
          type="button"
          onClick={() => navigate(listType === "internships" ? "/recruiter/internships" : "/recruiter/jobs")} 
          className="w-[91px] h-[38px] px-4 py-2 rounded-[6px] border border-[#0E6FFD] bg-white text-[#0E6FFD] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <img src={blueLeftArrow} alt="Back" className="w-4 h-4 object-contain" />
          <span className="w-[33px] h-[20px] font-inter font-medium text-[14px] leading-[20px] tracking-normal text-[#0E6FFD] text-center inline-flex items-center justify-center">
            Back
          </span>
        </button>
      </div>

      <div className="w-full flex flex-col gap-1">
        <h1 className="font-inter font-bold text-[22px] md:text-[24px] leading-[30px] md:leading-[32px] tracking-normal text-[#111827]">
          Your Posted Listings
        </h1>
        <p className="font-inter font-normal text-[13px] md:text-[14px] leading-[20px] tracking-normal text-[#6B7280] whitespace-normal sm:whitespace-nowrap">
          Track and manage all your {listType === "internships" ? "internship postings" : "job postings"} that are currently under review.
        </p>
      </div>

      <div className="w-full bg-white rounded-[8px] border border-[#E5E7EB] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col justify-between">
        <div className="w-full overflow-x-auto no-scrollbar">
          <table className="w-full min-w-[1000px] text-left border-collapse">
            <thead>
              <tr className="h-[53px] bg-[#F8FAFC] border-b border-[#E5E7EB]">
                {TABLE_HEADERS.map((header) => (
                  <th key={header.label} className={`${header.width} ${header.extraPadding || "px-4"} py-[14px] ${header.align === "center" ? "text-center" : ""}`}>
                    {header.srOnly ? (
                      <span className="sr-only">{header.label}</span>
                    ) : (
                      <span className="inline-block whitespace-nowrap font-inter font-semibold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#64748B]">
                        {header.label}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-12">
                    <Loader size="medium" text="Loading under review jobs..." />
                  </td>
                </tr>
              ) : listings.length > 0 ? (
                listings.map((item, index) => (
                  <TableRow
                    key={item.id}
                    item={item}
                    index={index}
                    isActiveMenu={activeMenuId === item.id}
                    onToggleMenu={() => setActiveMenuId(activeMenuId === item.id ? null : item.id)}
                    onCloseMenu={() => setActiveMenuId(null)}
                    onEditRequest={(editItem) => navigate(listType === "internships" ? "/recruiter/post-internship" : "/recruiter/post-job", { state: { editItem: editItem.rawJob || editItem } })}
                    onDeleteRequest={(targetItem) => setDeleteModalItem(targetItem)}
                    onClick={() => navigate(listType === "internships" ? "/recruiter/internships/details" : "/recruiter/jobs/details", { state: { [listType === "internships" ? "internshipData" : "jobData"]: item.rawJob || item, [listType === "internships" ? "internshipId" : "jobId"]: item._id } })}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-sm text-gray-500">
                    No under review listings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="w-full h-[61px] border-t border-[#E5E7EB] py-[12px] px-[24px] flex items-center justify-center">
          <div className="w-[107.92px] h-[36px] rounded-[6px] border border-[#E5E7EB] flex items-center overflow-hidden">
            <button 
              type="button" 
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="w-[36px] h-[36px] p-[8px] flex items-center justify-center text-[#64748B] hover:bg-gray-50 disabled:opacity-40 transition cursor-pointer border-r border-[#E5E7EB]"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="w-[37.92px] h-[36px] pt-[7.5px] pr-[16px] pb-[8.5px] pl-[16px] bg-[#EFF6FF] flex items-center justify-center">
              <span className="w-[5.92px] h-[20px] font-inter font-semibold text-[14px] leading-[20px] tracking-normal text-[#2563EB] inline-flex items-center justify-center">
                {currentPage}
              </span>
            </div>
            <button 
              type="button" 
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage >= totalPages}
              className="w-[36px] h-[36px] p-[8px] flex items-center justify-center text-[#64748B] hover:bg-gray-50 disabled:opacity-40 transition cursor-pointer border-l border-[#E5E7EB]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <DeleteModal
        isOpen={Boolean(deleteModalItem)}
        onClose={handleModalClose}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
