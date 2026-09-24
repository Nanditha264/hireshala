import { useState } from "react";
import toast from "react-hot-toast";
import StatsCards from "./components/StatsCards";
import EnquiryTable from "./components/EnquiryTable";
import ViewProfileModal from "./components/ViewProfileModal";
import { initialEnquiries, initialStats } from "./data/mockEnquiries";

export default function CorporateLaunchpad() {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [stats, setStats] = useState(initialStats);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  // Recalculate stats dynamically based on base totals from design (128, 60, 59, 82)
  const updateStats = (updatedEnquiries) => {
    const baseTotal = 128;
    const basePending = 60;
    const baseResolved = 59;
    const baseEnrolled = 82;

    const pendingDiff =
      updatedEnquiries.filter((e) => e.status === "Pending").length -
      initialEnquiries.filter((e) => e.status === "Pending").length;

    const resolvedDiff =
      updatedEnquiries.filter((e) => e.status === "Resolved").length -
      initialEnquiries.filter((e) => e.status === "Resolved").length;

    setStats((prevStats) =>
      prevStats.map((stat) => {
        switch (stat.id) {
          case "total":
            return {
              ...stat,
              value: String(baseTotal + (updatedEnquiries.length - initialEnquiries.length)),
            };
          case "pending":
            return { ...stat, value: String(basePending + pendingDiff) };
          case "resolved":
            return { ...stat, value: String(baseResolved + resolvedDiff) };
          case "enrolled":
            return { ...stat, value: String(baseEnrolled + resolvedDiff) };
          default:
            return stat;
        }
      })
    );
  };

  const handleOpenViewProfile = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setIsModalOpen(true);
  };

  const handleUpdateStatus = (id, newStatus) => {
    const updated = enquiries.map((item) => {
      if (item.id === id) {
        return { ...item, status: newStatus };
      }
      return item;
    });

    setEnquiries(updated);
    updateStats(updated);

    if (selectedEnquiry && selectedEnquiry.id === id) {
      setSelectedEnquiry((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const handleExportCSV = () => {
    if (!enquiries.length) {
      toast.error("No enquiries data available to export!");
      return;
    }

    const headers = [
      "S.No",
      "Name",
      "Email",
      "WhatsApp Number",
      "Status",
      "Company",
      "Location",
      "Applied Date",
    ];

    const rows = enquiries.map((e, idx) => [
      idx + 1,
      `"${(e.name || "").replace(/"/g, '""')}"`,
      `"${(e.email || "").replace(/"/g, '""')}"`,
      `"${(e.whatsapp || "").replace(/"/g, '""')}"`,
      `"${(e.status || "").replace(/"/g, '""')}"`,
      `"${(e.company || "").replace(/"/g, '""')}"`,
      `"${(e.location || "").replace(/"/g, '""')}"`,
      `"${(e.appliedDate || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `corporate_launchpad_enquiries_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Title Header (Mobile View Only matching Figma mobile spec) */}
      <h1 className="font-sans font-bold text-[22px] sm:text-[24px] text-[#002068] block md:hidden">
        Enquiry-Corporate Launchpad Program
      </h1>

      {/* Top 4 Metric Cards */}
      <StatsCards stats={stats} />

      {/* Main Table Panel */}
      <EnquiryTable
        enquiries={enquiries}
        onOpenViewProfile={handleOpenViewProfile}
        onExportCSV={handleExportCSV}
      />

      {/* Profile Detail Modal */}
      <ViewProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        enquiry={selectedEnquiry}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
