import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import { Megaphone, CircleDollarSign, UserRoundPlus, BriefcaseBusiness, GraduationCap } from "lucide-react";

const ACTIONS = [
  { id: "announcements", title: "Pending\nAnnouncements", subtitle: "3 Awaiting Approval", path: "/admin/dashboard/announcements", icon: Megaphone },
  { id: "refunds", title: "Refund Status", subtitle: "5 Refund Requests", path: "/admin/dashboard/refunds", icon: CircleDollarSign },
  { id: "employer", title: "Add Employer", subtitle: "Register new company", path: "/admin/dashboard/add-employer", icon: UserRoundPlus },
  { id: "job", title: "Add Job", subtitle: "Create new Job", path: "/admin/dashboard/add-job-post", icon: BriefcaseBusiness },
  { id: "internship", title: "Add Internship", subtitle: "Create Internship", path: "/admin/dashboard/add-internship-post", icon: GraduationCap },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs font-['Inter',sans-serif]">
      <h2 className="mb-4 text-sm font-medium text-slate-800">Quick Actions</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {ACTIONS.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => navigate(action.path)}
              className="flex w-full min-w-0 flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/40 px-2.5 py-3.5 text-center cursor-pointer transition-all duration-150 hover:bg-blue-50/40 hover:border-blue-200 hover:shadow-2xs active:scale-[0.98]"
            >
              <div className="mb-2 w-8 h-8 rounded-lg bg-blue-50 text-[#005DF6] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <span className="whitespace-pre-line text-xs font-medium text-slate-800 leading-tight">
                {action.title}
              </span>
              <span className="mt-1 text-[11px] font-normal text-slate-500 truncate">
                {action.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default memo(QuickActions);