import { memo } from "react";
import { useNavigate } from "react-router-dom";

const PENDING_ADMIN_ALERTS = [
  {
    id: "pending-verifications",
    badge: "Pending Verifications",
    badgeClassName: "bg-amber-50 text-[#B45309]",
    title: "164 Recruiter Accounts & 48 Postings Under Review",
    description:
      "Company KYC checks and recruiter job/internship postings awaiting moderation.",
    actionLabel: "Verify",
    actionVariant: "primary",
    route: "/admin/recruiter-management",
  },
  {
    id: "payment-approvals",
    badge: "Payment Approvals",
    badgeClassName: "bg-blue-50 text-[#1D4ED8]",
    title: "34 Corporate Launchpad Enrollments Awaiting Approval",
    description:
      "₹1,000 portal registration paid; awaiting admin approval and offline fee ledger activation.",
    actionLabel: "Review",
    actionVariant: "primary",
    route: "/admin/corporate-launchpad",
  },
  {
    id: "career-support-sessions",
    badge: "Career Support Sessions",
    badgeClassName: "bg-amber-50 text-[#B45309]",
    title: "214 Students Pending Mentorship Sessions",
    description:
      "Active Career Support enrollees waiting in queue for session slot allocation.",
    actionLabel: "Schedule",
    actionVariant: "secondary",
    route: "/admin/career-support",
  },
  {
    id: "unassigned-enquiries",
    badge: "Unassigned Enquiries",
    badgeClassName: "bg-rose-50 text-[#E11D48]",
    title: "148 New / Pending Enquiries Across Channels",
    description:
      "Student, College/TPO, Company, and Program enquiries awaiting counselor assignment.",
    actionLabel: "Assign",
    actionVariant: "secondary",
    route: "/admin/college-tpo-enquiries",
  },
];

function PendingActionsSection() {
  const navigate = useNavigate();

  return (
    <section id="sec-pending-actions" className="space-y-4 min-w-0">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          09. Pending Actions &amp; Admin Alerts
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Priority operational items requiring verification, payment approval, session scheduling, or assignment
        </p>
      </div>

      {/* 2x2 Alert Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {PENDING_ADMIN_ALERTS.map((alert) => {
          const isPrimary = alert.actionVariant === "primary";
          return (
            <div
              key={alert.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-start justify-between gap-4 min-w-0"
            >
              <div className="min-w-0 space-y-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${alert.badgeClassName}`}
                >
                  {alert.badge}
                </span>

                <h3 className="text-sm sm:text-[14px] font-bold text-slate-900 leading-snug">
                  {alert.title}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {alert.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate(alert.route)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer shrink-0 ${
                  isPrimary
                    ? "bg-[#1D4ED8] hover:bg-[#1E40AF] text-white"
                    : "bg-white hover:bg-slate-50 text-slate-800 border border-slate-200"
                }`}
              >
                {alert.actionLabel}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default memo(PendingActionsSection);
