import { Search, ChevronDown, ArrowDownToLine } from "lucide-react";
import ViewButton from "../../../../components/admin/common/ViewButton";

export default function CollegeEnquiriesTable({
  enquiries = [],
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  requirementFilter,
  onRequirementFilterChange,
  stateFilter,
  onStateFilterChange,
  states = [],
  onViewDetails,
  onExportCSV,
}) {
  const getStatusBadge = (st) => {
    switch (st) {
      case "New":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]/80">
            New
          </span>
        );
      case "In Progress":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]/80">
            In Progress
          </span>
        );
      case "Contacted":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/80">
            Contacted
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
            {st}
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* SECTION HEADER */}
      <div className="p-5 md:p-6 pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-base md:text-lg font-bold text-[#0F172A]">
            TPO & College List
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Review submitted college and placement contact details.
          </p>
        </div>
        <div className="text-xs md:text-sm text-[#64748B] font-medium self-end sm:self-auto">
          {enquiries.length} {enquiries.length === 1 ? "record" : "records"}
        </div>
      </div>

      {/* FILTER TOOLBAR */}
      <div className="p-4 sm:p-5 pt-3">
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[220px]">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search college, TPO, email or city..."
              className="w-full h-9 text-xs pl-8 pr-3 rounded-xl border border-slate-200/90 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all text-slate-700"
            />
          </div>

          {/* Status Dropdown */}
          <div className="relative min-w-[130px]">
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="w-full h-9 appearance-none text-xs pl-3 pr-7 rounded-xl border border-slate-200/90 bg-white text-slate-700 font-normal focus:outline-none focus:border-[#2563EB] cursor-pointer"
            >
              <option value="All">All statuses</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Contacted">Contacted</option>
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Requirements Dropdown */}
          <div className="relative min-w-[150px]">
            <select
              value={requirementFilter}
              onChange={(e) => onRequirementFilterChange(e.target.value)}
              className="w-full h-9 appearance-none text-xs pl-3 pr-7 rounded-xl border border-slate-200/90 bg-white text-slate-700 font-normal focus:outline-none focus:border-[#2563EB] cursor-pointer"
            >
              <option value="All">All requirements</option>
              <option value="Campus Placement">Campus Placement</option>
              <option value="Internship">Internship</option>
              <option value="Career Program">Career Program</option>
              <option value="Industry Workshop">Industry Workshop</option>
              <option value="Other">Other</option>
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* States Dropdown */}
          <div className="relative min-w-[125px]">
            <select
              value={stateFilter}
              onChange={(e) => onStateFilterChange(e.target.value)}
              className="w-full h-9 appearance-none text-xs pl-3 pr-7 rounded-xl border border-slate-200/90 bg-white text-slate-700 font-normal focus:outline-none focus:border-[#2563EB] cursor-pointer"
            >
              <option value="All">All states</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Export CSV Button */}
          {onExportCSV && (
            <button
              type="button"
              onClick={onExportCSV}
              className="flex items-center gap-1.5 h-9 px-3.5 text-xs font-medium text-slate-700 bg-white border border-slate-200/90 rounded-xl hover:bg-slate-50 transition-colors shrink-0 shadow-2xs cursor-pointer whitespace-nowrap ml-auto"
            >
              <ArrowDownToLine size={13} className="text-slate-500" />
              Export CSV
            </button>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border-t border-slate-100">
        <table className="w-full min-w-[3430] table-fixed text-left text-xs sm:text-sm border-collapse">
          <colgroup>
  <col className="w-[64px]" />   {/* S.No */}
  <col className="w-[290px]" />  {/* College */}
  <col className="w-[160px]" />  {/* State */}
  <col className="w-[220px]" />  {/* College Email */}
  <col className="w-[230px]" />  {/* College Contact */}
  <col className="w-[270px]" />  {/* TPO Name */}
  <col className="w-[210px]" />  {/* TPO Email */}
  <col className="w-[200px]" />  {/* TPO Contact */}
  <col className="w-[210px]" />  {/* Coordinator Name */}
  <col className="w-[210px]" />  {/* Coordinator Email */}
  <col className="w-[290px]" />  {/* Coordinator Contact */}
  <col className="w-[120px]" />  {/* City */}
  <col className="w-[260px]" />  {/* Students Placement */}
  <col className="w-[260px]" />  {/* Students Internship */}
  <col className="w-[190px]" />  {/* Requirements */}
  <col className="w-[150px]" />  {/* Submitted */}
  <col className="w-[100px]" />  {/* Status */}
  <col className="w-[100px]" />  {/* Action */}
</colgroup>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[10.5px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider select-none">
              <th className="py-3 px-3 text-center w-12 whitespace-nowrap">
                S.No
              </th>
              <th className="py-3 px-3  min-w-[220px] whitespace-nowrap">
                College / Institution Name
              </th>
              <th className="py-3 px-3 whitespace-nowrap max-w-[150px]">
                State
              </th>
              <th className="py-3 px-5 min-w-[220px] whitespace-nowrap">
                College Email
              </th>
              <th className="py-3 px-3  whitespace-nowrap">
                College Contact Number
              </th>
              <th className="py-3 px-3 pl-6 whitespace-nowrap">
                TPO / Placement Head Name
              </th>
              <th className="py-3 px-3 min-w-[220px] whitespace-nowrap">
                TPO Email
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                TPO Contact Number
              </th>

              <th className="py-3 px-3 whitespace-nowrap max-w-[200px]">Coordinator Name</th>
              <th className="py-3 px-3 min-w-[220px] whitespace-nowrap">Coordinator Email</th>
              <th className="py-3 px-3 pr-14 text-center min-w-[110px]">Coordinator Contact Number</th>
              <th className="py-3 px-3 pl-6 whitespace-nowrap ">
                City
              </th>
              <th className="py-3 px-3 text-center min-w-[110px]">
                   Students Ready for Placement
              </th>
              <th className="py-3 px-3 text-center min-w-[180px]">
                   Students Ready for Internship
              </th>
              <th className="py-3 px-3 pl-6 whitespace-nowrap">
                Requirements
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                Submitted
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                Status
              </th>
              <th className="py-3 px-3 text-center whitespace-nowrap sticky right-0 bg-slate-50 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {enquiries.length === 0 ? (
              <tr>
                <td
                  colSpan={18}
                  className="py-12 text-center text-slate-400 text-xs sm:text-sm"
                >
                  No college enquiries found matching your criteria.
                </td>
              </tr>
            ) : (
              enquiries.map((row, idx) => (
                <tr
                  key={row.id ?? row._id ?? idx}
                  className="group hover:bg-slate-50/70 transition-colors border-b border-slate-100 text-xs sm:text-[13px] text-slate-700"
                >
                  {/* S.NO */}
                  <td className="px-5 py-4 text-center font-normal text-slate-400 whitespace-nowrap">
                    {idx + 1}
                  </td>

                  {/* COLLEGE NAME */}
                  <td className="px-5 py-4 whitespace-nowrap font-medium text-slate-900">
                    {row.collegeName}
                  </td>

                  {/* STATE */}
                  <td className="px-2 py-4 text-slate-500 whitespace-nowrap font-normal">
                    {row.state}
                  </td>

                  {/* COLLEGE EMAIL */}
                  <td className="px-5 py-4 text-slate-500 whitespace-nowrap font-normal">
                    <a
                      href={`mailto:${row.collegeEmail}`}
                      className="text-slate-500 hover:text-blue-600 hover:underline"
                    >
                      {row.collegeEmail}
                    </a>
                  </td>

                  {/* COLLEGE CONTACT NUMBER */}
                  <td className="px-5 py-4 text-slate-500 whitespace-nowrap font-normal">
                    <a
                      href={`tel:${row.collegeContact}`}
                      className="text-slate-500 hover:text-blue-600 hover:underline"
                    >
                      {row.collegeContact}
                    </a>
                  </td>

                  {/* TPO NAME */}
                  <td className="px-10 py-4 font-normal text-slate-700 whitespace-nowrap">
                    {row.tpoName}
                  </td>

                  {/* TPO EMAIL */}
                  <td className="px-3 py-4 text-slate-500 whitespace-nowrap font-normal">
                    <a
                      href={`mailto:${row.tpoEmail}`}
                      className="text-slate-500 hover:text-blue-600 hover:underline"
                    >
                      {row.tpoEmail}
                    </a>
                  </td>

                  {/* TPO CONTACT NUMBER */}
                  <td className="px-5 py-4 text-slate-500 pr-7 whitespace-nowrap font-normal">
                    <a
                      href={`tel:${row.tpoContact}`}
                      className="text-slate-500 hover:text-blue-600 hover:underline"
                    >
                      {row.tpoContact}
                    </a>
                  </td>
                  {/* COORDINATOR NAME */}
                  <td className="px-5 py-4 pl-10 font-normal text-slate-700">
                   <div
                     className="max-w-[150px] truncate"
                     title={row.coordinatorName}
                    >
                      {row.coordinatorName}
                  </div>
                </td>

                  {/* COORDINATOR EMAIL */}
                  <td className="px-5 py-4 text-slate-500 whitespace-nowrap font-normal">
                  <a
                    href={`mailto:${row.coordinatorEmail}`}
                    className="text-slate-500 hover:text-blue-600 hover:underline"
              >
                    {row.coordinatorEmail}
                 </a>
               </td>

                  {/* COORDINATOR CONTACT NUMBER */}
                  <td className="px-11 py-2.5 pr-10 text-slate-500 whitespace-nowrap font-normal">
                  <a
                    href={`tel:${row.coordinatorContact}`}
                    className="text-slate-500 hover:text-blue-600 hover:underline"
                 >
                    {row.coordinatorContact}
                 </a>
                </td>

                  {/* CITY */}
                  <td className="px-3 pl-4 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                    {row.city}
                  </td>

                  {/* STUDENTS READY FOR PLACEMENT */}
<td className="px-5 py-4 text-center whitespace-nowrap">
  <span className="inline-flex items-center justify-center min-w-[48px] px-2.5 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/80">
    {row.placementStrength}
  </span>
</td>

{/* STUDENTS READY FOR INTERNSHIP */}
<td className="px-5 py-4 text-center whitespace-nowrap">
  <span className="inline-flex items-center justify-center min-w-[48px] px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]/80">
    {row.internshipStrength}
  </span>
</td>

                  {/* REQUIREMENTS */}
                  <td className="px-6 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 flex-wrap max-w-[220px]">
                      {row.requirements.slice(0, 2).map((req, i) => (
                        <span
                          key={req}
                          className="px-1 py-2 rounded-full bg-slate-100 text-slate-600 text-[10px] font-normal border border-slate-200/60 whitespace-nowrap"
                        >
                          {req}
                        </span>
                      ))}
                      {row.requirements.length > 2 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-normal border border-slate-200/60">
                          +{row.requirements.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* SUBMITTED DATE */}
                  <td className="px-3 py-4 text-slate-500 whitespace-nowrap font-normal">
                    {row.submittedDate}
                  </td>

                  {/* STATUS */}
                  <td className="px-2 py-4 whitespace-nowrap">
                    {getStatusBadge(row.status)}
                  </td>

                  {/* FIXED / STICKY ACTION */}
                  <td className="px-3 py-4 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                    <ViewButton
                      onClick={() => onViewDetails(row)}
                      label="View"
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
