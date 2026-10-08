import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Document, Page, pdfjs } from "react-pdf";
import {
  X,
  MapPin,
  User,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Loader2,
} from "lucide-react";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const statusBadgeStyles = {
  New: "bg-[#DBEAFE] text-[#2563EB]",
  Applied: "bg-[#DBEAFE] text-[#2563EB]",
  Shortlisted: "bg-[#DCFCE7] text-[#059669]",
  "Interview Scheduled": "bg-[#FFEDD5] text-[#EA580C]",
  "Under Review": "bg-[#F1F5F9] text-[#475569]",
  Rejected: "bg-red-50 text-red-600",
  Selected: "bg-emerald-50 text-emerald-700",
  "Offer Accepted": "bg-emerald-50 text-emerald-700",
  Joined: "bg-emerald-50 text-emerald-700",
  "Not Joined": "bg-rose-50 text-rose-700",
  "Offer Declined": "bg-rose-50 text-rose-700",
  "Joining Pending": "bg-amber-50 text-amber-700",
};

const CandidateProfilePanel = ({
  candidate,
  isOpen,
  loading = false,
  onClose,
  onScheduleInterview,
}) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1);
  const pdfContainerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [prevCandidateId, setPrevCandidateId] = useState(candidate?.id || candidate?._id);

  const currentCandidateId = candidate?.id || candidate?._id;
  if (currentCandidateId !== prevCandidateId) {
    setPrevCandidateId(currentCandidateId);
    setPageNumber(1);
    setNumPages(null);
    setScale(1);
  }

  useEffect(() => {
    const element = pdfContainerRef.current;
    if (!element) return;

    const updateWidth = () => setContainerWidth(element.clientWidth);
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);

    return () => observer.disconnect();
  }, [candidate]);

  if (!candidate || isOpen === false) return null;

  const resume = candidate.resume || {};
  const candidateName =
    candidate.name || candidate.fullName || candidate.candidateName || "Candidate Profile";
  const candidateStatus =
    candidate.joiningStatus || candidate.status || "New";
  const candidateEmail = resume.email || candidate.email || "";
  const candidatePhone = resume.phone || candidate.phone || "";
  const candidateLocation = resume.location || candidate.location || "";

  const resumeUrl =
    resume?.url ||
    resume?.fileUrl ||
    candidate.resumeUrl ||
    (typeof candidate.resume === "string" ? candidate.resume : null);

  const onDocumentLoadSuccess = ({ numPages: totalPages }) => {
    setNumPages(totalPages);
  };

  const onDocumentLoadError = (error) => {
    console.error("Resume failed to load:", resumeUrl, error);
  };

  const previousPage = () => setPageNumber((page) => Math.max(page - 1, 1));
  const nextPage = () =>
    setPageNumber((page) => Math.min(page + 1, numPages || 1));
  const zoomIn = () => setScale((value) => Math.min(value + 0.2, 2));
  const zoomOut = () => setScale((value) => Math.max(value - 0.2, 0.6));

  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
      <button
        type="button"
        aria-label="Close candidate profile"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/40"
      />

      <div className="relative flex h-full w-full flex-col bg-white shadow-2xl sm:max-w-[600px] animate-in slide-in-from-right duration-200">
        {/* ================= HEADER ================= */}
        <div className="shrink-0 border-b border-[#E2E8F0] px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="flex min-w-0 gap-3 sm:gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#F8FAFC] sm:size-16">
                <User
                  className="size-6 text-[#93C5FD] sm:size-8"
                  fill="currentColor"
                  strokeWidth={0}
                />
              </div>

              <div className="min-w-0 pt-0.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-2.5">
                  <p className="truncate text-lg font-bold text-[#0F172A] sm:text-2xl">
                    {candidateName}
                  </p>

                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:py-1 sm:text-xs ${
                      statusBadgeStyles[candidateStatus] ||
                      "bg-[#F1F5F9] text-[#475569]"
                    }`}
                  >
                    {candidateStatus}
                  </span>

                  {loading && (
                    <Loader2 className="size-4 animate-spin text-[#1748E8]" />
                  )}
                </div>

                <div className="mt-1 flex flex-col text-xs text-[#94A3B8] sm:mt-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:text-sm">
                  {candidateEmail && (
                    <span className="truncate">{candidateEmail}</span>
                  )}

                  {candidateEmail && candidatePhone && (
                    <span className="hidden text-[#CBD5E1] sm:inline">|</span>
                  )}

                  {candidatePhone && <span>{candidatePhone}</span>}
                </div>

                {candidateLocation && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#64748B] sm:mt-2 sm:text-sm">
                    <MapPin className="size-3.5 shrink-0 sm:size-4" />
                    <span className="truncate">{candidateLocation}</span>
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg p-1 text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#64748B] transition-colors"
            >
              <X className="size-5 sm:size-6" />
            </button>
          </div>

          <div className="mt-5 flex flex-col items-center sm:mt-7">
            <span className="text-sm font-semibold text-[#2563EB] sm:text-base">
              Resume
            </span>
            <span className="mt-2 h-[3px] w-[60px] rounded-full bg-[#2563EB] sm:mt-2.5 sm:w-[70px]" />
          </div>
        </div>

        {/* ================= PDF VIEWER ================= */}
        <div className="min-h-0 flex-1 overflow-auto bg-white px-3 py-4 sm:px-6 sm:py-6">
          <div
            ref={pdfContainerRef}
            className="w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white min-h-[300px] flex items-center justify-center"
          >
            {!resumeUrl ? (
              <div className="flex flex-col items-center justify-center px-4 py-16 text-center sm:py-20">
                <div className="flex size-12 items-center justify-center rounded-full bg-slate-100 mb-3 text-slate-400">
                  <User className="size-6" />
                </div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  No Resume Uploaded
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  The candidate has not provided a resume document.
                </p>
              </div>
            ) : (
              <Document
                file={resumeUrl}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading={
                  <div className="flex items-center justify-center py-16 text-sm text-[#64748B] sm:py-20 gap-2">
                    <Loader2 className="size-4 animate-spin text-[#1748E8]" />
                    Loading resume...
                  </div>
                }
                error={
                  <div className="flex flex-col items-center justify-center px-4 py-16 text-center sm:py-20">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Unable to load resume
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Please check the resume URL or upload format.
                    </p>
                  </div>
                }
              >
                {containerWidth > 0 && (
                  <Page
                    pageNumber={pageNumber}
                    scale={scale}
                    width={containerWidth}
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                  />
                )}
              </Document>
            )}
          </div>
        </div>

        {/* ================= CONTROLS ================= */}
        <div className="flex h-11 shrink-0 items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-2 text-[#475569] sm:px-4">
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={previousPage}
              disabled={pageNumber <= 1}
              className="rounded p-1.5 hover:bg-[#E2E8F0] disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>

            <span className="min-w-[45px] text-center text-xs sm:min-w-[55px]">
              {pageNumber} / {numPages || "--"}
            </span>

            <button
              type="button"
              onClick={nextPage}
              disabled={!numPages || pageNumber >= numPages}
              className="rounded p-1.5 hover:bg-[#E2E8F0] disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={zoomOut}
              className="rounded p-1.5 hover:bg-[#E2E8F0]"
            >
              <ZoomOut className="size-4" />
            </button>

            <span className="min-w-[40px] text-center text-xs sm:min-w-[45px]">
              {Math.round(scale * 100)}%
            </span>

            <button
              type="button"
              onClick={zoomIn}
              className="rounded p-1.5 hover:bg-[#E2E8F0]"
            >
              <ZoomIn className="size-4" />
            </button>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="shrink-0 border-t border-slate-200/90 bg-white px-3 py-3 sm:px-6 sm:py-3.5">
          <div className="flex gap-2 sm:gap-3">
            {onScheduleInterview && (
              <button
                type="button"
                onClick={() => onScheduleInterview(candidate)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 hover:bg-blue-700 px-3 h-9 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer"
              >
                <CalendarPlus className="size-3.5 shrink-0" />
                Schedule Interview
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="flex-1 whitespace-nowrap rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 px-3 h-9 text-xs sm:text-sm font-medium text-slate-700 transition-colors cursor-pointer"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CandidateProfilePanel;
