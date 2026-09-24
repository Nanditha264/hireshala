
"use client";

import React from "react";
import { X, UserRound, FileText } from "lucide-react";

const DEFAULT_GOALS =
  "I am looking for guidance regarding my career, skills, projects, internships, and future opportunities.";

const STATUS_STYLES = {
  COMPLETED: "border-[#A7E8B9] bg-[#F0FFF4] text-[#008A2E]",
  PENDING: "border-[#F8DCC0] bg-[#FFF9F3] text-[#F97316]",
  "ON HOLD": "border-[#E4D3FA] bg-[#FBF5FF] text-[#8B5CF6]",
};

const STATUS_LABELS = {
  COMPLETED: "Completed",
  PENDING: "Pending",
  "ON HOLD": "On Hold",
};

const getValue = (value) => {
  if (value === null || value === undefined) {
    return "-";
  }

  const stringValue = String(value).trim();

  return stringValue || "-";
};

const normalizeStatus = (status) => {
  const normalizedStatus = getValue(status).toUpperCase();

  return STATUS_LABELS[normalizedStatus] ? normalizedStatus : "ON HOLD";
};

const SessionDetails = ({ session, onClose, onStatusChange }) => {
  if (!session || typeof session !== "object") {
    return null;
  }

  const goals =
    typeof session.goals === "string" && session.goals.trim()
      ? session.goals.trim()
      : DEFAULT_GOALS;

  const wordCount = goals.split(/\s+/).filter(Boolean).length;
  const status = normalizeStatus(session.status);

  const callingDate =
    status === "COMPLETED"
      ? `${getValue(session.bookingDate)} ${getValue(session.scheduledTime)}`
      : "-";

  const handleClose = () => {
    if (typeof onClose === "function") {
      onClose();
    }
  };

  const handleStatusChange = (nextStatus) => {
    if (typeof onStatusChange === "function") {
      onStatusChange(nextStatus);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 px-4">
      {/* ================= BACKDROP ================= */}
      <button
        type="button"
        aria-label="Close session details"
        onClick={handleClose}
        className="absolute inset-0 cursor-default bg-transparent"
      />

      {/* ================= CENTER MODAL ================= */}
      <dialog
        open
        aria-labelledby="session-details-title"
        className="relative z-10 m-0 max-h-[90vh] w-full max-w-[500px] overflow-y-auto rounded-[10px] bg-white p-0 shadow-2xl"
      >
        {/* ================= HEADER ================= */}
        <div className="sticky top-0 z-20 flex h-[59px] items-center justify-between border-b border-[#E5E7EB] bg-white px-[14px]">
          <div className="flex items-center gap-4">
            <h2
              id="session-details-title"
              className="text-[15px] font-bold text-[#111827]"
            >
              Session Details
            </h2>

            <span
              className={`rounded-full border px-[9px] py-[3px] text-[11px] font-medium ${STATUS_STYLES[status]}`}
            >
              {STATUS_LABELS[status]}
            </span>
          </div>

          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close session details"
            className="flex h-[28px] w-[28px] items-center justify-center rounded-[7px] border border-[#DCE3EC] bg-white text-[#64748B] transition hover:bg-[#F8FAFC]"
          >
            <X size={16} strokeWidth={1.7} />
          </button>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="px-[14px] pb-7 pt-[12px]">
          {/* ================= USER CARD ================= */}
          <div className="flex min-h-[69px] items-center gap-3 rounded-[13px] border border-[#DCE5F0] bg-[#F7F9FC] px-[14px]">
            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[11px] bg-[#123E91]">
              <UserRound
                size={25}
                strokeWidth={2.2}
                className="text-white"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-[18px] text-[#111827]">
                {getValue(session.name)}
              </p>

              <p className="mt-[1px] truncate text-[12px] leading-[17px] text-[#6B7280]">
                {getValue(session.email)}
              </p>
            </div>
          </div>

          {/* ================= SESSION DETAILS ================= */}
          <div className="mt-[14px]">
            <DetailRow label="Name" value={getValue(session.name)} />

            <DetailRow label="Email" value={getValue(session.email)} />

            <DetailRow
              label="Mobile No."
              value={getValue(session.mobile)}
            />

            <DetailRow
              label="Booking Date"
              value={getValue(session.bookingDate)}
            />

            <DetailRow
              label="Scheduled Time"
              value={getValue(session.scheduledTime)}
            />

            <DetailRow
              label="Calling Date"
              value={callingDate}
              last
            />
          </div>

          {/* ================= GOALS ================= */}
          <div className="mt-[15px]">
            <h3 className="text-[12px] font-bold text-[#1F2937]">
              Goals and Challenges
            </h3>

            <div className="relative mt-[11px] min-h-[105px] rounded-[12px] border border-[#F0DFFA] bg-[#F8F9FC] px-[15px] py-[18px]">
              <div className="flex gap-[10px]">
                <FileText
                  size={18}
                  strokeWidth={1.8}
                  className="mt-[2px] shrink-0 text-[#6B7280]"
                />

                <p className="pr-[5px] break-words text-[12px] leading-[18px] text-[#6B7280]">
                  {goals}
                </p>
              </div>

              <span className="absolute bottom-[7px] right-[9px] text-[7px] text-[#6B7280]">
                {wordCount} / 500 WORDS
              </span>
            </div>
          </div>

          {/* ================= UPDATE STATUS ================= */}
          <div className="mt-[15px]">
            <h3 className="text-[12px] font-bold text-[#1F2937]">
              Update Status
            </h3>

            <div className="mt-[12px] grid grid-cols-3 gap-[10px]">
              {/* PENDING */}
              <button
                type="button"
                onClick={() => handleStatusChange("PENDING")}
                className="h-[35px] rounded-[9px] border border-[#F8DCC0] bg-[#FFF9F3] text-[12px] font-medium text-[#F97316] transition hover:opacity-80"
              >
                Pending
              </button>

              {/* COMPLETED */}
              <button
                type="button"
                onClick={() => handleStatusChange("COMPLETED")}
                className="h-[35px] rounded-[9px] border border-[#B7E8C4] bg-[#E9FAED] text-[12px] font-medium text-[#008A2E] transition hover:opacity-80"
              >
                Completed
              </button>

              {/* ON HOLD */}
              <button
                type="button"
                onClick={() => handleStatusChange("ON HOLD")}
                className="h-[35px] rounded-[9px] border border-[#E4D3FA] bg-[#FBF5FF] text-[12px] font-medium text-[#8B5CF6] transition hover:opacity-80"
              >
                On Hold
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
};

/* =========================================================
   DETAIL ROW
========================================================= */

const DetailRow = ({ label, value, last = false }) => {
  return (
    <div
      className={`flex min-h-[33px] items-center ${
        !last ? "border-b border-[#E2E8F0]" : ""
      }`}
    >
      <span className="w-[94px] shrink-0 text-[12px] font-normal text-[#64748B]">
        {label}
      </span>

      <span className="min-w-0 break-words text-[12px] font-medium text-[#111827]">
        {value}
      </span>
    </div>
  );
};

export default SessionDetails;
