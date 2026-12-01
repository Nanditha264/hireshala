export default function EnrollFilterTabs({
  activeTab = "All",
  onTabChange,
  counts = {},
}) {
  const formatCount = (val) => {
    if (val === undefined || val === null) return "0";
    if (typeof val === "number") return val.toLocaleString("en-IN");
    return String(val);
  };

  const tabs = [
    { id: "All", label: "All", count: formatCount(counts.All) },
    { id: "Selected", label: "Selected", count: formatCount(counts.Selected) },
    { id: "Pending", label: "Pending", count: formatCount(counts.Pending) },
    { id: "Ongoing", label: "Ongoing", count: formatCount(counts.Ongoing) },
    { id: "Running", label: "Running", count: formatCount(counts.Running) },
    { id: "Completed", label: "Completed", count: formatCount(counts.Completed) },
    { id: "Refund", label: "Refund", count: formatCount(counts.Refund) },
  ];

  return (
    <div className="w-full rounded-xl border border-[#DCE3EC] bg-white p-1.5 shadow-2xs overflow-x-auto scrollbar-none">
      <div className="flex items-center gap-2 min-w-max">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`
                py-2 px-5 sm:px-7 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 flex items-center gap-2.5 cursor-pointer
                ${
                  isActive
                    ? "bg-[#165DF5] text-white font-semibold shadow-xs"
                    : "text-[#475569] hover:text-[#0F172A] hover:bg-slate-50"
                }
              `}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-all ${
                  isActive
                    ? "bg-[#0D44B8] text-white"
                    : "bg-[#0F172A] text-white"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
