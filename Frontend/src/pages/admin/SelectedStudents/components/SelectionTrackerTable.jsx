import { useState } from "react";
import ViewButton from "../../../../components/admin/common/ViewButton";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

export default function SelectionTrackerTable({
  selections = [],
  onViewDetails,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [prevSelections, setPrevSelections] = useState(selections);

  if (selections !== prevSelections) {
    setPrevSelections(selections);
    setCurrentPage(1);
  }

  const totalEntries = selections.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / rowsPerPage));
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalEntries);
  const currentRecords = selections.slice(startIndex, endIndex);

  const getSelectionTypeBadge = (type) => {
    switch (type) {
      case "Internship":
        return "bg-sky-50 text-[#0284c7] border-sky-200/60";
      case "Company Job Posting":
        return "bg-purple-50 text-purple-600 border-purple-200/60";
      case "Premium Opportunities":
        return "bg-amber-50 text-amber-700 border-amber-200/60";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200/60";
    }
  };

  const getJoiningStatusBadge = (status) => {
    switch (status) {
      case "Joined":
        return "bg-emerald-50 text-emerald-600 border-emerald-200/60";
      case "Offer Received":
        return "bg-amber-50 text-amber-700 border-amber-200/60";
      case "Selected":
        return "bg-blue-50 text-[#005DF6] border-blue-200/60";
      case "Not Joined / Declined":
        return "bg-rose-50 text-rose-700 border-rose-200/60";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200/60";
    }
  };

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[11px] font-['Inter',sans-serif]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
              <th className="py-3 px-3 whitespace-nowrap text-center w-12">S.No</th>
              <th className="py-3 px-3 whitespace-nowrap">Student Name</th>
              <th className="py-3 px-3 whitespace-nowrap">Student ID</th>
              <th className="py-3 px-3 whitespace-nowrap">Mobile No.</th>
              <th className="py-3 px-3 whitespace-nowrap">Email ID</th>
              <th className="py-3 px-3 whitespace-nowrap text-center">Selection Type</th>
              <th className="py-3 px-3 whitespace-nowrap">Company Name</th>
              <th className="py-3 px-3 whitespace-nowrap">Recruiter Name</th>
              <th className="py-3 px-3 whitespace-nowrap">Role / Profile</th>
              <th className="py-3 px-3 whitespace-nowrap">Selection Date</th>
              <th className="py-3 px-3 whitespace-nowrap">Offered Compensation</th>
              <th className="py-3 px-3 whitespace-nowrap">Location</th>
              <th className="py-3 px-3 whitespace-nowrap">Work Mode</th>
              <th className="py-3 px-3 whitespace-nowrap text-center">Joining Status</th>
              <th className="py-3 px-3 text-center whitespace-nowrap sticky right-0 bg-[#FAFBFD] border-l border-slate-200/70 text-slate-400 font-medium z-20">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-normal text-slate-600 bg-white">
            {currentRecords.length === 0 ? (
              <tr>
                <td colSpan={15} className="py-10 text-center text-slate-400 font-normal">
                  No selection records found matching your filters.
                </td>
              </tr>
            ) : (
              currentRecords.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-blue-50/30 transition-colors group"
                >
                  {/* S. No. */}
                  <td className="py-2.5 px-3 text-slate-400 font-normal text-center whitespace-nowrap">
                    {startIndex + index + 1}
                  </td>

                  {/* Student Name */}
                  <td className="py-2.5 px-3 font-normal text-slate-700 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onViewDetails && onViewDetails(item)}
                      className="font-normal text-slate-700 hover:text-blue-600 transition-colors cursor-pointer text-left"
                    >
                      {item.studentName}
                    </button>
                  </td>

                  {/* Student ID */}
                  <td className="py-2.5 px-3 font-normal text-blue-600 whitespace-nowrap">
                    {item.studentId}
                  </td>

                  {/* Mobile No. */}
                  <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                    {item.mobileNo}
                  </td>

                  {/* Email ID */}
                  <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap font-normal">
                    {item.email}
                  </td>

                  {/* Selection Type Badge */}
                  <td className="py-2.5 px-3 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal border ${getSelectionTypeBadge(
                        item.selectionType
                      )}`}
                    >
                      {item.selectionType}
                    </span>
                  </td>

                  {/* Company Name */}
                  <td className="py-2.5 px-3 font-normal text-slate-700 whitespace-nowrap">
                    {item.companyName}
                  </td>

                  {/* Recruiter Name */}
                  <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                    {item.recruiterName}
                  </td>

                  {/* Role / Profile */}
                  <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap font-normal">
                    {item.role}
                  </td>

                  {/* Selection Date */}
                  <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                    {item.selectionDateDisplay}
                  </td>

                  {/* Offered Compensation */}
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <div className="font-medium text-slate-700">
                      {item.offeredCompensation}
                    </div>
                    <div className="text-[10px] text-slate-400 font-normal mt-0.5">
                      {item.compensationType}
                    </div>
                  </td>

                  {/* Location */}
                  <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                    {item.location}
                  </td>

                  {/* Work Mode */}
                  <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                    {item.workMode}
                  </td>

                  {/* Joining Status */}
                  <td className="py-2.5 px-3 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal border ${getJoiningStatusBadge(
                        item.joiningStatus
                      )}`}
                    >
                      {item.joiningStatus}
                    </span>
                  </td>

                  {/* Actions (Sticky Column matching PaymentTable) */}
                  <td className="py-2 px-3 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.05)] z-10 transition-colors">
                    <ViewButton
                      onClick={() => onViewDetails && onViewDetails(item)}
                      label="View"
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Component matching PaymentTable */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalEntries}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={(size) => {
          setRowsPerPage(size);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}
