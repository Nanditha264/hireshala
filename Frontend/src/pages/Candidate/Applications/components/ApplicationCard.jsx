import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Ban, X } from "lucide-react";
import CompanyLogo from "../../../../features/internships/components/CompanyLogo";
import getApplicationStatus from "../utils/applicationStatus";

const ApplicationCard = ({ application = {} }) => {
  const navigate = useNavigate();
  const {
    logo = "",
    companyName = "Company",
    jobTitle = "Job Opening",
    location = "",
    salary = "",
    employmentType = "",
    appliedDate = "",
    status = "",
  } = application;

  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const isSelected =
    typeof status === "string" && status.trim().toLowerCase() === "selected";
  const statusMeta = getApplicationStatus(status);
  const statusBadge = (
    <span
      className={`pointer-events-none inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 font-hanken text-[10px] font-semibold sm:text-[11px] ${statusMeta.className}`}
    >
      <span className={`size-1.5 rounded-full ${statusMeta.dotClassName}`} />
      {statusMeta.label}
    </span>
  );

  // Application details (JD + status) live on this dedicated route.
  const targetPath = `/student/applications/${application?._id || application?.id}`;

  const handleOfferClick = () => {
    setIsOfferModalOpen(true);
  };

  const closeOfferModal = () => {
    setIsOfferModalOpen(false);
  };

  useEffect(() => {
    if (!isOfferModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeOfferModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOfferModalOpen]);

  const handleCardClick = () => {
    navigate(targetPath);
  };

  return (
    <>
      {/* CARD CONTAINER */}
      <div className="relative flex min-h-[4.5rem] w-full cursor-pointer select-none rounded-xl border border-[#C7DCFF] bg-white px-4 py-3 shadow-[0_2px_4px_rgba(15,23,42,0.12)] transition-all duration-200 ease-in-out hover:-translate-y-1 hover:border-[#A8C7FF] hover:shadow-[0_8px_20px_rgba(37,99,235,0.15)] max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:p-3.5 sm:flex-row sm:items-center lg:h-[4rem] lg:px-5 lg:py-2">
        <button
          type="button"
          aria-label={`View ${jobTitle} opportunity`}
          onClick={handleCardClick}
          className="absolute inset-0 z-0 h-full w-full cursor-pointer rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0057B8] focus:ring-offset-2"
        />

        {/* TOP / LEFT SECTION: LOGO + DETAILS */}
        <div className="pointer-events-none relative z-10 flex min-w-0 flex-1 cursor-pointer items-start gap-3 sm:items-center lg:gap-5">
          {/* Company Logo */}
          <div className="flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md bg-transparent lg:size-12">
            <CompanyLogo
              company={companyName}
              logo={logo}
              item={application}
              className="h-10 w-10 lg:h-12 lg:w-12 rounded-lg border border-slate-100 shadow-2xs"
            />
          </div>

          {/* Job Details */}
          <div className="min-w-0 flex-1 cursor-pointer">
            <h3 className="truncate font-inter text-sm font-bold leading-5 text-[#0F172A] cursor-pointer lg:text-[1rem] lg:leading-6">
              {jobTitle}
            </h3>

            <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#64748B] cursor-pointer lg:mt-1 lg:gap-x-3 lg:gap-y-1">
              <span className="cursor-pointer">{companyName}</span>
              <span className="font-hanken text-[#6B7280]">•</span>
              <span className="cursor-pointer">{location}</span>
              <span className="font-hanken text-[#6B7280]">•</span>
              <span className="cursor-pointer">{salary}</span>
              <span className="font-hanken text-[#6B7280]">•</span>
              <span className="cursor-pointer">{employmentType}</span>
            </div>
          </div>
        </div>

        {/* BOTTOM / RIGHT SECTION: ACTIONS & DATE */}
        <div className="relative z-10 flex shrink-0 flex-col max-sm:ml-0 max-sm:w-full max-sm:gap-2.5 sm:ml-3 sm:items-end sm:justify-center sm:gap-1.5 lg:ml-6 lg:gap-2">
          {isSelected ? (
            <>
              {/* Action Buttons */}
              <div className="flex w-full items-center gap-2.5 sm:w-auto sm:gap-1.5 lg:gap-3">
                {/* Accept Offer */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOfferClick();
                  }}
                  className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#007A55] px-3 font-inter text-xs font-semibold text-white transition hover:bg-[#006B4B] sm:h-5 sm:flex-none sm:px-2 sm:text-[11px] sm:font-normal lg:h-8 lg:min-w-[7rem] lg:gap-2 lg:px-4 lg:text-xs"
                >
                  <CheckCircle className="size-4 sm:size-3 lg:size-4" />
                  <span>Accept Offer</span>
                </button>

                {/* Decline Offer */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOfferClick();
                  }}
                  className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#D5E5FF] px-3 font-inter text-xs font-semibold text-[#475569] transition hover:bg-[#C5DAFA] sm:h-5 sm:flex-none sm:px-2 sm:text-[11px] lg:h-8 lg:min-w-[7rem] lg:gap-2 lg:px-4 lg:text-xs"
                >
                  <Ban className="size-4 sm:size-3 lg:size-4" />
                  <span>Decline Offer</span>
                </button>
              </div>

              {/* Applied Date / Timestamp + status */}
              <div className="flex w-full items-center justify-end gap-2 sm:w-auto sm:gap-2.5 sm:pr-1">
                <span className="font-hanken text-xs font-bold text-[#0F172A]">
                  {appliedDate}
                </span>
                {statusBadge}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-end max-sm:w-full sm:pr-1">
              <span className="font-hanken text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                APPLIED ON
              </span>
              <div className="mt-1 flex items-center gap-2 sm:gap-2.5">
                <span className="font-hanken text-xs font-bold text-[#0F172A]">
                  {appliedDate}
                </span>
                {statusBadge}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* JOB OFFER POPUP MODAL */}
      {isOfferModalOpen && (
        <dialog
          open
          aria-labelledby="job-offer-title"
          aria-describedby="job-offer-description"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeOfferModal();
          }}
          className="fixed inset-0 z-[999] m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-black/30 p-4 backdrop-blur-[1px] max-sm:p-3"
        >
          <div className="relative w-full max-w-[36.5rem] rounded-2xl bg-white px-10 pb-10 pt-8 shadow-[0_20px_50px_rgba(15,23,42,0.2)] max-sm:max-h-[90vh] max-sm:overflow-y-auto max-sm:rounded-xl max-sm:px-5 max-sm:pb-7 max-sm:pt-6">
            <button
              type="button"
              onClick={closeOfferModal}
              aria-label="Close offer popup"
              className="absolute right-5 top-5 flex size-8 cursor-pointer items-center justify-center rounded-full text-[#475569] transition hover:bg-[#F1F5F9] max-sm:right-3 max-sm:top-3"
            >
              <X className="size-6" />
            </button>

            <div className="relative mx-auto flex h-[13rem] w-[13rem] items-center justify-center max-sm:h-[10rem] max-sm:w-[10rem]">
              <span
                aria-hidden="true"
                className="absolute left-3 top-4 size-2 rounded-sm bg-[#9BC2E8]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 top-8 size-2 rounded-sm bg-[#B5D9CC]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-7 right-7 size-2 rounded-sm bg-[#F8D8A8]"
              />

              <div
                aria-hidden="true"
                className="relative flex h-[9rem] w-[9rem] rotate-[-3deg] items-center justify-center rounded-xl border border-[#C7DBFF] bg-[#DCE8FF] shadow-[0_10px_25px_rgba(37,99,235,0.15)] max-sm:h-[7rem] max-sm:w-[7rem]"
              >
                <div className="flex flex-col gap-2">
                  <span className="h-2 w-16 rounded-full bg-[#C5D4EF]" />
                  <span className="h-2 w-12 rounded-full bg-[#AEBED8]" />
                  <span className="h-2 w-16 rounded-full bg-[#AEBED8]" />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -bottom-5 -right-5 flex size-16 items-center justify-center rounded-full border-4 border-white bg-[#007A55] shadow-[0_5px_15px_rgba(0,122,85,0.2)] max-sm:size-14"
                >
                  <CheckCircle
                    className="size-8 text-white max-sm:size-7"
                    strokeWidth={2.5}
                  />
                </div>
              </div>
            </div>
          
            <div className="text-center">
              <h2
                id="job-offer-title"
                className="text-[1.8rem] font-bold leading-tight text-[#0F172A] max-sm:text-[1.45rem]"
              >
                You've received a job offer!
              </h2>
              <p
                id="job-offer-description"
                className="mx-auto mt-3 max-w-[31rem] text-lg leading-7 text-[#475569] max-sm:text-sm max-sm:leading-6"
              >
                Congratulations! You've been offered the{" "}
                <span className="text-[#0057B8]">{jobTitle}</span> position at{" "}
                <span className="font-semibold text-[#0057B8]">
                  {companyName}
                </span>
              </p>
              <p className="mt-5 text-base text-[#475569] max-sm:mt-4 max-sm:text-sm">
                Would you like to accept or decline this offer?
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 max-sm:mt-6 max-sm:gap-3">
                <button
                  type="button"
                  onClick={closeOfferModal}
                  className="inline-flex h-14 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#007A55] px-4 text-base font-semibold text-white shadow-[0_8px_16px_rgba(0,122,85,0.18)] transition hover:bg-[#006B4B] max-sm:h-12 max-sm:text-sm"
                >
                  <CheckCircle className="size-5 max-sm:size-4" /> Accept Offer
                </button>
                <button
                  type="button"
                  onClick={closeOfferModal}
                  className="inline-flex h-14 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D5E5FF] px-4 text-base font-semibold text-[#475569] transition hover:bg-[#C5DAFA] max-sm:h-12 max-sm:text-sm"
                >
                  <Ban className="size-5 max-sm:size-4" /> Decline Offer
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  closeOfferModal();
                  navigate(targetPath);
                }}
                className="mt-6 cursor-pointer text-sm font-semibold text-[#0057B8] transition hover:underline max-sm:mt-5 max-sm:text-xs"
              >
                View Offer Details & Benefits
              </button>
            </div>
          </div>
        </dialog> )} </> );
};

export default ApplicationCard;