import LaunchpadTable from "../../CorporateLaunchpad/components/LaunchpadTable";

const renderStatus = (status) => {
  switch (status) {
    case "Completed":
      return (
        <span className="inline-flex items-center gap-1.5 font-semibold text-xs text-[#16A34A]">
          <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
          Completed
        </span>
      );
    case "Pending":
      return (
        <span className="inline-flex items-center gap-1.5 font-semibold text-xs text-[#EA580C]">
          <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
          Pending
        </span>
      );
    case "Running":
    case "Running Internship":
      return (
        <span className="inline-flex items-center gap-1.5 font-semibold text-xs text-[#2563EB]">
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          Running
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 font-medium text-xs text-gray-600">
          <span className="w-2 h-2 rounded-full bg-gray-400" />
          {status}
        </span>
      );
  }
};

const ENROLLMENT_COLUMNS = [
  { header: "S.NO.", headerClass: "w-16", cellClass: "text-[#64748B] font-medium text-[13px]", render: (_, serialNum) => serialNum },
  { header: "NAME", key: "name", cellClass: "font-semibold text-[#18253A] text-[13.5px]" },
  { header: "EMAIL", key: "email", cellClass: "text-[#505B6A] font-normal text-[13px]" },
  { header: "PHONE", key: "phone", cellClass: "text-[#1E293B] font-normal text-[13px]" },
  { header: "STATUS", key: "status", cellClass: "whitespace-nowrap", render: (item) => renderStatus(item.status) },
  { header: "TIME CYCLE", key: "timeCycle", cellClass: "text-[#334155] font-medium text-[13px] whitespace-nowrap" },
  {
    header: "ACTION",
    cellClass: "whitespace-nowrap",
    render: (item, _, onOpenViewProfile) => (
      <button
        type="button"
        onClick={() => onOpenViewProfile(item)}
        className="bg-gradient-to-r from-[#1A56DB] to-[#0E2E75] text-white px-3.5 py-1.5 rounded-[8px] font-medium text-[13px] hover:opacity-90 transition shadow-xs cursor-pointer"
      >
        View Profile
      </button>
    ),
  },
];

const ENROLLMENT_STATUS_OPTIONS = [
  { label: "ALL", value: "ALL", color: "font-bold text-[#18253A]" },
  { label: "Completed", value: "Completed", color: "font-semibold text-[#16A34A]" },
  { label: "Pending", value: "Pending", color: "font-semibold text-[#EA580C]" },
  { label: "Running", value: "Running", color: "font-semibold text-[#2563EB]" },
];

export default function EnrollmentTable({ enrollments = [], onOpenViewProfile, onExportCSV }) {
  return (
    <LaunchpadTable
      items={enrollments}
      columns={ENROLLMENT_COLUMNS}
      statusOptions={ENROLLMENT_STATUS_OPTIONS}
      searchPlaceholder="Search by name, email,....."
      searchFields={["name", "email", "phone"]}
      onOpenViewProfile={onOpenViewProfile}
      onExportCSV={onExportCSV}
      itemTypeLabel="recruiters."
    />
  );
}
