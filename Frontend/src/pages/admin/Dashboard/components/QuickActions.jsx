import { useNavigate } from "react-router-dom";
import { Megaphone, CircleDollarSign, UserRoundPlus, BriefcaseBusiness, GraduationCap } from "lucide-react";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    { id: "announcements", title: "Pending\nAnnouncements", subtitle: "3 Awaiting Approval", path: "/admin/dashboard/announcements", icon: Megaphone },
    { id: "refunds", title: "Refund Status", subtitle: "5 Refund Requests", path: "/admin/dashboard/refunds", icon: CircleDollarSign },
    { id: "employer", title: "Add Employer", subtitle: "Register new company", path: "/admin/dashboard/add-employer", icon: UserRoundPlus },
    { id: "job", title: "Add Job", subtitle: "Create new Job", path: "/admin/dashboard/add-job-post", icon: BriefcaseBusiness },
    { id: "internship", title: "Add Internship", subtitle: "Create Internship", path: "/admin/dashboard/add-internship-post", icon: GraduationCap },
  ];

  return (
    <section className="w-full mb-8 rounded-xl bg-white px-4 py-5 sm:px-5 sm:pt-4 sm:pb-6 shadow-[0_6px_8px_rgba(0,0,0,0.28)]">
      <h2 className="mb-4 text-[19px] sm:text-[20px] md:text-[16px] font-medium leading-none text-black">Quick Actions</h2>

      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3  lg:gap-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button key={action.id} type="button" onClick={() => navigate(action.path)} className="flex  w-full min-w-0 flex-col items-center justify-center rounded-[18px] border-2 border-[#F0F0F0] bg-white px-2 py-4 text-center  cursor-pointer transition-all duration-200 hover:border-[#8DB4FF] hover:shadow-sm active:scale-[0.98]   sm:border-[3px] sm:px-3 ">
              <Icon className="mb-2 h-11 w-11 text-[#2855E8] sm:h-10 sm:w-10 lg:h-8 lg:w-8" strokeWidth={2.5} />
              <span className="whitespace-pre-line text-[17px] font-medium l text-black sm:text-[18px] lg:leading-4  lg:text-[13px] ">{action.title}</span>
              <span className="mt-[2px] text-[13px] leading-4 text-[#8791A3] sm:text-[14px]  lg:text-[11px] ">{action.subtitle}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;