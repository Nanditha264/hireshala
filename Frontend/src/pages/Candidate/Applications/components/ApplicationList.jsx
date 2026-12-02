import { useNavigate } from "react-router-dom";
import ApplicationTable from "./ApplicationTable";
import { FolderSearch, ArrowRight } from "lucide-react";
import Loader from "../../../../components/Common_ui/Loader/Loader";

const ApplicationList = ({ applications = [], activeTab = "all", isLoading = false, error = null }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex w-full items-center justify-center rounded-2xl border border-[#C7DCFF] bg-white py-14" aria-label="Loading applications">
        <Loader text="Loading applications..." showText />
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="flex w-full flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50/30 py-14 px-6 text-center">
        <h3 className="font-hanken text-base font-bold text-slate-800 sm:text-lg">Unable to load applications</h3>
        <p className="mt-1.5 max-w-md font-hanken text-xs sm:text-sm text-slate-500 leading-relaxed">{error}</p>
      </div>
    );
  }

  if (applications.length === 0) {
    const getEmptyInfo = () => {
      if (activeTab === "managed") {
        return {
          title: "No Premium Opportunities Applications",
          desc: "You haven't applied to any Premium Opportunities opportunities yet. Explore fast-track hiring roles curated by Hireshala.",
          btnText: "Explore Premium Opportunities",
          link: "/student/premium-opportunities",
        };
      }
      if (activeTab === "job") {
        return {
          title: "No Job Applications",
          desc: "You haven't applied for any full-time jobs yet. Browse our verified job openings and apply to start your career.",
          btnText: "Explore Jobs",
          link: "/student/opportunities/job-openings",
        };
      }
      if (activeTab === "internship") {
        return {
          title: "No Internship Applications",
          desc: "You haven't applied for any internships yet. Gain hands-on industry experience by applying to live internships.",
          btnText: "Explore Internships",
          link: "/student/opportunities/internships",
        };
      }
      return {
        title: "No Applications Yet",
        desc: "You haven't applied to any positions yet. Start applying to verified jobs and internships matching your skills.",
        btnText: "Explore Opportunities",
        link: "/student/dashboard",
      };
    };

    const empty = getEmptyInfo();

    return (
      <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#C7DCFF] bg-[#F8FAFC] py-14 px-6 text-center shadow-xs">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0052CC] mb-3.5 ring-4 ring-[#EFF6FF]/60 shadow-xs">
          <FolderSearch className="size-7" strokeWidth={1.8} />
        </div>
        <h3 className="font-hanken text-base font-bold text-slate-800 sm:text-lg">
          {empty.title}
        </h3>
        <p className="mt-1.5 max-w-md font-hanken text-xs sm:text-sm text-slate-500 leading-relaxed">
          {empty.desc}
        </p>
        <button
          type="button"
          onClick={() => navigate(empty.link)}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#013280] px-5 py-2.5 font-hanken text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#002566] hover:shadow-md cursor-pointer"
        >
          <span>{empty.btnText}</span>
          <ArrowRight className="size-4" />
        </button>
      </div>
    );
  }

  return <ApplicationTable applications={applications} />;
};

export default ApplicationList;