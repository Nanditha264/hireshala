import LaunchpadTable from "./LaunchpadTable";

const renderStatus = (status) => {
  switch (status) {
    case "Pending":
      return (
        <span className="inline-flex items-center gap-1.5 font-medium text-xs text-[#EA580C]">
          <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
          Pending
        </span>
      );
    case "Resolved":
      return (
        <span className="inline-flex items-center gap-1.5 font-medium text-xs text-[#16A34A]">
          <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
          Resolved
        </span>
      );
    case "Rejected":
      return (
        <span className="inline-flex items-center gap-1.5 font-medium text-xs text-[#DC2626]">
          <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
          Rejected
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 font-medium text-xs text-gray-600">
          <span className="w-2 h-2 rounded-full bg-gray-400" />
          {status || ""}
        </span>
      );
  }
};

const ENQUIRY_COLUMNS = [
  { header: "S.NO.", headerClass: "w-16", cellClass: "text-gray-500 font-normal", render: (_, serialNum) => serialNum },
  { header: "NAME", key: "name", cellClass: "font-bold text-gray-900" },
  { header: "EMAIL", key: "email", cellClass: "text-gray-600 font-normal" },
  { header: "WHATSAPP NUMBER", key: "whatsapp", cellClass: "text-gray-700 font-normal whitespace-nowrap" },
  { header: "STATUS", key: "status", cellClass: "whitespace-nowrap", render: (item) => renderStatus(item.status) },
  {
    header: "ACTION",
    headerClass: "text-center",
    cellClass: "text-center whitespace-nowrap",
    render: (item, _, onOpenViewProfile) => (
      <button
        type="button"
        onClick={() => onOpenViewProfile(item)}
        className="px-5 py-1.5 text-white text-xs font-semibold rounded-lg transition shadow-xs hover:opacity-90 cursor-pointer bg-gradient-to-r from-[#1A56DB] to-[#0E2E75]"
      >
        View Profile
      </button>
    ),
  },
];

const ENQUIRY_STATUS_OPTIONS = [
  { label: "ALL", value: "ALL", color: "font-bold text-[#18253A]" },
  { label: "Pending", value: "Pending", color: "font-semibold text-[#F06418]" },
  { label: "Resolved", value: "Resolved", color: "font-semibold text-[#00A63C]" },
  { label: "Rejected", value: "Rejected", color: "font-semibold text-[#EF1B23]" },
];

export default function EnquiryTable({ enquiries = [], onOpenViewProfile, onExportCSV }) {
  return (
    <LaunchpadTable
      items={enquiries}
      columns={ENQUIRY_COLUMNS}
      statusOptions={ENQUIRY_STATUS_OPTIONS}
      searchPlaceholder="Search by Name, Email, WhatsApp Number..."
      searchFields={["name", "email", "whatsapp", "company", "location"]}
      onOpenViewProfile={onOpenViewProfile}
      onExportCSV={onExportCSV}
      itemTypeLabel="recruiters."
    />
  );
}
