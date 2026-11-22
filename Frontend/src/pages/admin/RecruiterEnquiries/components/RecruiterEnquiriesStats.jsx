import { memo } from "react";
import { Mail, Clock, Check } from "lucide-react";

const RecruiterEnquiriesStats = ({ stats }) => {
  const formatCount = (count) => {
    const num = Number(count) || 0;
    return num < 10 ? `0${num}` : `${num}`;
  };

  const statItems = [
    {
      id: "total",
      label: "Total Enquiries",
      value: formatCount(stats?.total),

    },
    {
      id: "pending",
      label: "Pending Enquiries",
      value: formatCount(stats?.pending),
    },
    {
      id: "resolved",
      label: "Resolved Enquiries",
      value: formatCount(stats?.resolved),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {statItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.id}
            className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 flex items-center justify-between shadow-xs"
          >
            <div>
              <p className="text-xs font-semibold text-[#475569] select-none">
                {item.label}
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight leading-none">
                {item.value}
              </h3>
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default memo(RecruiterEnquiriesStats);
