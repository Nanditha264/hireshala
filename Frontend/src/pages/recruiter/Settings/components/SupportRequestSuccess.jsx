
import React from "react";
import { Check, FileText, Mail, Star, X } from "lucide-react";

const SupportRequestSuccess = ({
  onClose,
  ticket = {
    ticketId: "TKT-9210",
    category: "Job Posting Issue",
    subject: "Unable to post job opening",
    submittedOn: "May 24, 2026 | 10:30 AM",
    email: "piyush@example.com",
  },
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      {/* Modal */}
      <div
        className="relative max-h-[95vh] w-full max-w-[500px] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:max-w-[600px] sm:p-6 lg:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="support-success-title"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close support request confirmation"
          className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#6B7280] transition hover:bg-[#F3F4F6] hover:text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0069DC] focus:ring-offset-2"
        >
          <X size={20} strokeWidth={2} />
        </button>

        {/* Success Icon + Stars */}
        <div className="relative mx-auto mb-3 flex h-[150px] w-[180px] items-center justify-center sm:h-[170px]">
          <Star
            size={21}
            fill="currentColor"
            aria-hidden="true"
            className="absolute left-0 top-6 text-[#4385f5]"
          />

          <Star
            size={27}
            fill="currentColor"
            aria-hidden="true"
            className="absolute right-1 top-0 text-[#5d94f5]"
          />

          <Star
            size={17}
            fill="currentColor"
            aria-hidden="true"
            className="absolute bottom-8 left-7 text-[#65e79c]"
          />

          <Star
            size={15}
            fill="currentColor"
            aria-hidden="true"
            className="absolute bottom-12 right-0 text-[#8be9b3]"
          />

          {/* Success Circle */}
          <div className="flex h-[110px] w-[110px] items-center justify-center rounded-full bg-[#c8ffdd] sm:h-[120px] sm:w-[120px]">
            <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full border-[7px] border-[#20bd5b] sm:h-[80px] sm:w-[80px]">
              <Check
                size={48}
                strokeWidth={3}
                aria-hidden="true"
                className="text-[#20bd5b] sm:h-[52px] sm:w-[52px]"
              />
            </div>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1
            id="support-success-title"
            className="font-inter text-base font-bold tracking-tight text-[#111827] sm:text-lg lg:text-[24px]"
          >
            Support Request Submitted!
          </h1>

          <p className="mx-auto mt-3 max-w-[650px] text-[11px] leading-5 text-[#6B7280] sm:mt-4 sm:text-xs sm:leading-7 lg:text-[14px]">
            Your support request has been successfully submitted.
            <br className="hidden sm:block" />
            Our team will review it and get back to you shortly.
          </p>
        </div>

        {/* Request Summary */}
        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_5px_rgba(0,0,0,0.08)] sm:mt-8 sm:p-6 lg:p-[24px_28px]">
          {/* Summary Header */}
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eef5ff]">
              <FileText
                size={20}
                strokeWidth={2.5}
                aria-hidden="true"
                className="text-[#0069dc]"
              />
            </div>

            <h2 className="font-inter text-sm font-bold text-[#111827] sm:text-base">
              Request Summary
            </h2>
          </div>

          {/* Details */}
          <div className="divide-y divide-[#F3F4F6]">
            <SummaryRow
              label="Ticket ID"
              value={ticket.ticketId}
            />

            <SummaryRow
              label="Issue Category"
              value={ticket.category}
            />

            <SummaryRow
              label="Subject"
              value={ticket.subject}
            />

            <SummaryRow
              label="Submitted On"
              value={ticket.submittedOn}
            />
          </div>
        </div>

        {/* Email Notification */}
        <div className="mt-5 flex gap-3 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-4 sm:mt-6 sm:gap-4 sm:p-6">
          {/* Mail Icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm sm:h-11 sm:w-11">
            <Mail
              size={22}
              strokeWidth={2}
              aria-hidden="true"
              className="text-[#1269d3]"
            />
          </div>

          {/* Message */}
          <div className="min-w-0 text-xs leading-6 text-[#4B5563] sm:text-sm sm:leading-7">
            <p>We've sent a confirmation email to</p>

            <p className="break-all font-bold text-[#005dcc]">
              {ticket.email}
            </p>

            <p>
              You can track the status of your request in your support
              tickets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Reusable Summary Row */
const SummaryRow = ({ label, value }) => {
  return (
    <div className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <span className="shrink-0 text-[10px] font-medium text-[#6B7280] sm:text-xs lg:text-[14px]">
        {label}
      </span>

      <span className="min-w-0 break-words text-right text-[10px] font-medium text-[#222938] sm:text-xs lg:text-[14px]">
        {value}
      </span>
    </div>
  );
};

export default SupportRequestSuccess;

