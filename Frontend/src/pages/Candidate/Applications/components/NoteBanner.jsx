import React from "react";

const NoteBanner = () => {
  return (
    <div className="w-full rounded-xl border border-[#DBEAFE] bg-[#F4F9FF] px-4 py-2.5 sm:px-5 sm:py-2">
      <p className="font-hanken text-xs font-medium leading-relaxed text-[#64748B] sm:text-sm">
        <span className="font-extrabold text-[#002B9A] mr-2 inline-block">
          NOTE :
        </span>
        This page shows applications for currently active jobs only. If a recruiter closes or removes a job posting, that application will no longer be visible in your application list.
      </p>
    </div>
  );
};

export default NoteBanner;