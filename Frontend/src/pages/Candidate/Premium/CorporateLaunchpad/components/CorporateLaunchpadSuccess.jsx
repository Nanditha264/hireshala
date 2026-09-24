import React from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Check, FileText, Copy } from "lucide-react";

const DetailCard = ({ label, value, subValue, icon, onIconClick }) => {
  return (
    <div className="relative min-h-[92px] rounded-[7px] border border-[#E0E6EF] bg-[#FCFDFF] p-3.5">
      <p className="text-[11px] text-[#71809A]">{label}</p>
      <div className="mt-1 text-[13px] font-semibold text-[#263244]">
        {value}
      </div>
      {subValue && (
        <p className="mt-1 text-[11px] text-[#8E9CB1]">
          {subValue}
        </p>
      )}
      {icon && (
        <button
          type="button"
          onClick={onIconClick}
          className="absolute right-3 top-4 text-[#93A2B8] hover:text-[#2874EF] transition-colors cursor-pointer"
          title="Copy Application ID"
        >
          {icon}
        </button>
      )}
    </div>
  );
};

const NextItem = ({ children }) => {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-[8px] h-[8px] w-[8px] shrink-0 rounded-full bg-[#5367FF]" />
      <p className="text-[14px] leading-6 text-[#536174]">
        {children}
      </p>
    </div>
  );
};

const CorporateLaunchpadSuccess = ({ applicationData }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#F8FAFD] px-2 py-4 sm:px-3 lg:px-4">
      <div className="mx-auto w-full max-w-[1340px]">

        {/* PAGE HEADER */}
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-[30px] font-bold leading-[36px] text-[#002C87] sm:text-[34px]">
              Corporate Launchpad Program
            </h1>
            <p className="mt-1 text-[14px] text-[#71809A] sm:text-[15px]">
              Complete your application to begin the admission process.
            </p>
          </div>

          <div className="flex h-[64px] w-[145px] shrink-0 items-center justify-between rounded-[8px] border border-[#2874EF] bg-white px-3">
            <div>
              <p className="text-[10px] uppercase text-[#71809A]">
                Progress
              </p>
              <p className="text-[13px] font-bold text-[#2463E8]">
                Step 2 of 2
              </p>
            </div>
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#A9C8FF] bg-[#EAF2FF] text-[13px] font-bold text-[#2463E8]">
              100%
            </div>
          </div>
        </div>

        {/* PROGRESS */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex min-h-[66px] items-center gap-3 rounded-[7px] border border-[#65D6B2] bg-white px-3">
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#61D4B0] text-white">
              <Check size={19} />
            </div>
            <div>
              <p className="text-[15px] font-semibold text-[#4CC6A3]">
                Application Form
              </p>
              <p className="text-[12px] text-[#9AA7BA]">
                Personal & Career Details
              </p>
            </div>
          </div>

          <div className="flex min-h-[66px] items-center gap-3 rounded-[7px] border border-[#2874EF] bg-white px-3">
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#2874EF] text-[14px] font-bold text-white">
              2
            </div>
            <div>
              <p className="text-[15px] font-semibold text-[#36454F]">
                Application Submitted
              </p>
              <p className="text-[12px] text-[#8997AC]">
                Under Review
              </p>
            </div>
          </div>
        </div>

        {/* SUCCESS BANNER */}
        <div className="mt-5 rounded-[9px] border border-[#AFC0D8] bg-white px-4 py-14 text-center sm:px-8">
          <div className="mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#D8F8EC]">
            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-[#12B981] text-[#12B981]">
              <Check size={21} />
            </div>
          </div>

          <p className="mt-5 text-[12px] font-bold uppercase tracking-[1px] text-[#08AA7B]">
            Submission Received
          </p>
          <h2 className="mt-2 text-[28px] font-bold text-[#10182D] sm:text-[32px]">
            Application Submitted Successfully
          </h2>
          <p className="mx-auto mt-3 max-w-[650px] text-[14px] leading-6 text-[#6C7D98] sm:text-[15px]">
            Thank you for applying to the HireShala Corporate LaunchPad
            Program. Your candidate profile has been registered in our
            admissions evaluation queue.
          </p>
        </div>

        {/* APPLICATION DETAILS */}
        <div className="mt-5 rounded-[9px] border border-[#AFC0D8] bg-white p-4 sm:p-5">
          <div className="border-b border-[#E8EDF4] pb-4">
            <h3 className="flex items-center gap-2 text-[18px] font-bold text-[#263244]">
              <FileText size={19} className="text-[#5367FF]" />
              Application Details
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <DetailCard
              label="Application ID"
              value={
                applicationData?.applicationId ||
                applicationData?.application_id ||
                applicationData?.id ||
                applicationData?._id ||
                "N/A"
              }
              icon={<Copy size={16} />}
              onIconClick={() => {
                const currentAppId =
                  applicationData?.applicationId ||
                  applicationData?.application_id ||
                  applicationData?.id ||
                  applicationData?._id;
                if (currentAppId && currentAppId !== "N/A") {
                  navigator.clipboard.writeText(currentAppId)
                    .then(() => {
                      toast.success("Application ID copied to clipboard!");
                    })
                    .catch((err) => {
                      console.error("Failed to copy Application ID:", err);
                      toast.error("Failed to copy to clipboard.");
                    });
                }
              }}
            />

            <DetailCard
              label="Program"
              value="Corporate LaunchPad"
              subValue="12 Months Track"
            />

            <DetailCard
              label="Applied On"
              value={
                applicationData?.appliedOn ||
                new Date().toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })
              }
              subValue="Timestamp recorded"
            />

            <DetailCard
              label="Current Status"
              value={
                <span className="inline-flex rounded-full bg-[#FFF7E8] px-3 py-1 text-[11px] font-semibold text-[#D98500]">
                  ● {applicationData?.status || "Under Review"}
                </span>
              }
            />
          </div>
        </div>

        {/* WHAT'S NEXT */}
        <div className="mt-5 rounded-[9px] border border-[#AFC0D8] bg-white p-4 sm:p-6">
          <div className="flex items-center gap-3 border-b border-[#E8EDF4] pb-4">
            <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border-2 border-[#5367FF] text-[#5367FF]">
              <span className="text-[17px] font-semibold leading-none">
                i
              </span>
            </div>
            <h3 className="text-[20px] font-bold text-[#263244]">
              What's Next?
            </h3>
          </div>

          <div className="mt-5 space-y-4">
            <NextItem>
              Our admissions team will review your application.
            </NextItem>
            <NextItem>
              Profile verification usually takes 3-5 business days.
            </NextItem>
            <NextItem>
              You'll receive updates via Email, SMS, and your HireShala Dashboard.
            </NextItem>
            <NextItem>
              Keep your profile and resume updated during the review process.
            </NextItem>
          </div>
        </div>

        {/* BACK TO DASHBOARD */}
        <div className="mt-6 border-t border-[#E1E7F0] pt-6">
          <button
            type="button"
            onClick={() => navigate("/student/dashboard")}
            className="inline-flex items-center gap-2 rounded-[7px] border border-[#C9D5E7] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#39465A] transition hover:bg-[#F6F8FC] cursor-pointer"
          >
            <span className="text-[#5367FF]">⊞</span>
            Back to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};

export default CorporateLaunchpadSuccess;
