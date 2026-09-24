import React from "react";
import { X, Download } from "lucide-react";

const PaymentDetailModal = ({ isOpen, onClose, transaction }) => {
  if (!isOpen || !transaction) return null;

  const handleDownload = () => {
    const content = `
TRANSACTION DETAILS RECEIPT
====================================
S.No             : ${transaction.sNo || 1}
Unique ID        : ${transaction.uniqueId}
Transaction ID   : ${transaction.transactionId}
Transaction Mode : ${transaction.mode}
Name             : ${transaction.name}
Email ID         : ${transaction.email}
Mobile           : ${transaction.mobile}
Time / Date      : ${transaction.date} ${transaction.time}
Enrollment       : ${transaction.enrollment}
Status           : ${transaction.status}
Amount           : ${transaction.amount || "₹15,000"}
====================================
`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Transaction_${transaction.uniqueId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Map transaction mode color
  const getModeColor = (mode) => {
    switch (mode?.toLowerCase()) {
      case "upi":
        return "text-[#805AD5] font-bold";
      case "credit card":
        return "text-[#2F855A] font-bold";
      case "net banking":
        return "text-[#2B6CB0] font-bold";
      case "debit card":
        return "text-[#DD6B20] font-bold";
      default:
        return "text-[#805AD5] font-bold";
    }
  };

  // Map enrollment color
  const getEnrollmentColor = (enrollment) => {
    if (enrollment?.toLowerCase().includes("premium")) return "text-[#1E40AF] font-bold";
    if (enrollment?.toLowerCase().includes("launchpad")) return "text-[#1E40AF] font-bold";
    if (enrollment?.toLowerCase().includes("program")) return "text-[#2F855A] font-bold";
    return "text-[#805AD5] font-bold";
  };

  // Map status color
  const getStatusColor = (status) => {
    if (status === "Payment Done") return "text-[#15803D] font-bold";
    if (status === "Failed") return "text-[#DC2626] font-bold";
    return "text-[#D97706] font-bold";
  };

  const detailsList = [
    { label: "S.No", value: transaction.sNo || 1 },
    { label: "Unique ID", value: transaction.uniqueId },
    { label: "Transaction ID", value: transaction.transactionId },
    {
      label: "Transaction Mode",
      value: transaction.mode?.toUpperCase() === "UPI" ? "UPI" : transaction.mode,
      className: getModeColor(transaction.mode),
    },
    { label: "Name", value: transaction.name },
    { label: "Email ID", value: transaction.email },
    { label: "Mobile", value: transaction.mobile },
    { label: "Time / Date", value: `${transaction.date} ${transaction.time}` },
    {
      label: "Enrollment",
      value: transaction.enrollment,
      className: getEnrollmentColor(transaction.enrollment),
    },
    {
      label: "Status",
      value: transaction.status,
      className: getStatusColor(transaction.status),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        className="fixed inset-0 w-full h-full cursor-default bg-transparent border-0"
        onClick={onClose}
      />

      {/* Modal Card - Exact Figma Specs: Frame 2147226704 Width 512px, Height 528px */}
      <div className="relative w-full max-w-[512px] min-h-[528px] bg-white rounded-2xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 flex flex-col justify-between">
        {/* Header Bar - Exact Figma Specs: Width 512px, Height 69px, Padding 20px 24px, BG #1649BB, Border Bottom 1px #CFD2D7 */}
        <div className="w-full h-[69px] bg-[#1649BB] px-[24px] py-[20px] flex items-center justify-between border-b border-[#CFD2D7] shrink-0">
          <h3 className="font-['Inter'] font-bold text-[18px] text-white tracking-wide">
            Transaction Details
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
          <div className="space-y-3.5">
            {detailsList.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[125px_12px_1fr] sm:grid-cols-[140px_16px_1fr] items-center text-xs sm:text-[15px] font-['Inter']"
              >
                {/* Left Label */}
                <span className="font-bold text-[#334155]">
                  {item.label}
                </span>

                {/* Colon Separator */}
                <span className="text-[#64748B] font-medium">:</span>

                {/* Right Value */}
                <span
                  className={
                    item.className || "font-medium text-[#1E293B] break-all"
                  }
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Modal Footer Buttons */}
          <div className="flex items-center justify-between gap-3 sm:gap-4 mt-6 pt-2">
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-[44px] sm:h-[48px] rounded-[8px] border-2 border-[#E5E7EB] bg-white hover:bg-slate-50 px-3 sm:px-4 gap-2 flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <X className="w-4 h-4 text-[#475569] stroke-[2.5] shrink-0" />
              <span className="font-['Hanken_Grotesk',sans-serif] font-bold text-sm sm:text-[16px] text-[#475569] tracking-[0px] leading-none whitespace-nowrap">
                Close
              </span>
            </button>

            {/* Download Button */}
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 h-[44px] sm:h-[48px] rounded-[8px] bg-[linear-gradient(180deg,#003996_0%,#005DF6_100%)] hover:opacity-95 px-3 sm:px-4 gap-2 flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <Download className="w-4 h-4 text-white stroke-[2.5] shrink-0" />
              <span className="font-['Hanken_Grotesk',sans-serif] font-bold text-sm sm:text-[16px] text-white tracking-[0px] leading-none whitespace-nowrap">
                Download
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentDetailModal;
