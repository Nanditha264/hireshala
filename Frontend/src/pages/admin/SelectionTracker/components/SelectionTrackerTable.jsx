import React from "react";
import ViewButton from "../../../../components/admin/common/ViewButton";

export default function SelectionTrackerTable({ selections, onViewDetails }) {
  const getSelectionTypeBadge = (type) => {
    switch (type) {
      case "Internship":
        return "bg-sky-50 text-[#0284c7] border-sky-200/80";
      case "Company Job Posting":
        return "bg-purple-50 text-[#9333ea] border-purple-200/80";
      case "Premium Opportunities":
        return "bg-amber-50 text-[#b45309] border-amber-200/80";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const getJoiningStatusBadge = (status) => {
    switch (status) {
      case "Joined":
        return "bg-emerald-50 text-[#059669] border-emerald-200/80";
      case "Offer Received":
        return "bg-amber-50 text-[#b45309] border-amber-200/80";
      case "Selected":
        return "bg-blue-50 text-[#0d6efd] border-blue-200/80";
      case "Not Joined / Declined":
        return "bg-rose-50 text-[#e11d48] border-rose-200/80";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  if (selections.length === 0) {
    return (
      <div className="py-16 text-center text-slate-400">
        <p className="text-sm font-medium">No selection records found matching the filters.</p>
        <p className="text-xs text-slate-400 mt-1">Try resetting filters or adjusting search criteria.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto scrollbar-thin relative">
      <table className="w-full text-left text-xs border-separate border-spacing-0">
        <thead>
          <tr className="bg-slate-50/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap text-center w-12 bg-slate-50/80">S. No.</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Student Name</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Student ID</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Mobile No.</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Email ID</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap text-center bg-slate-50/80">Selection Type</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Company Name</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Recruiter Name</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Role / Profile</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Selection Date</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Offered Compensation</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Location</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap bg-slate-50/80">Work Mode</th>
            <th className="border-b border-slate-200 px-4 py-3.5 whitespace-nowrap text-center bg-slate-50/80">Joining Status</th>
            
            {/* Fixed Sticky Actions Column Header without left line */}
            <th className="sticky right-0 z-20 bg-[#F8FAFC] border-b border-slate-200 px-4 py-3.5 whitespace-nowrap text-center min-w-[110px]">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="text-slate-700">
          {selections.map((item, index) => (
            <tr
              key={item.id}
              className="hover:bg-slate-50/80 transition-colors group"
            >
              {/* S. No. */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-center font-semibold text-slate-500">
                {index + 1}
              </td>

              {/* Student Name */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onViewDetails && onViewDetails(item)}
                  className="font-bold text-slate-900 hover:text-[#0D6EFD] transition-colors cursor-pointer text-left"
                >
                  {item.studentName}
                </button>
              </td>

              {/* Student ID Column */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap font-medium text-slate-600">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200/60 font-mono">
                  {item.studentId}
                </span>
              </td>

              {/* Mobile No. */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-slate-600 font-medium">
                {item.mobileNo}
              </td>

              {/* Email ID */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-slate-600">
                {item.email}
              </td>

              {/* Selection Type Badge */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-center">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold border ${getSelectionTypeBadge(
                    item.selectionType
                  )}`}
                >
                  {item.selectionType}
                </span>
              </td>

              {/* Company Name */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap font-bold text-slate-900">
                {item.companyName}
              </td>

              {/* Recruiter Name */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-slate-700 font-medium">
                {item.recruiterName}
              </td>

              {/* Role / Profile */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-slate-800 font-medium">
                {item.role}
              </td>

              {/* Selection Date */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-slate-600">
                {item.selectionDateDisplay}
              </td>

              {/* Offered Compensation */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap">
                <div className="font-bold text-slate-900">
                  {item.offeredCompensation}
                </div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {item.compensationType}
                </div>
              </td>

              {/* Location */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-slate-700">
                {item.location}
              </td>

              {/* Work Mode */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-slate-700">
                {item.workMode}
              </td>

              {/* Joining Status */}
              <td className="border-b border-slate-100 px-4 py-4 whitespace-nowrap text-center">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold border ${getJoiningStatusBadge(
                    item.joiningStatus
                  )}`}
                >
                  {item.joiningStatus}
                </span>
              </td>

              {/* Actions (Fixed / Sticky Column without left line, using CareerSupport ViewButton) */}
              <td className="sticky right-0 z-10 bg-white group-hover:bg-[#F8FAFC] border-b border-slate-100 px-4 py-3.5 whitespace-nowrap text-center min-w-[110px] transition-colors">
                <ViewButton
                  onClick={() => onViewDetails && onViewDetails(item)}
                  label="View"
                  className="mx-auto"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
