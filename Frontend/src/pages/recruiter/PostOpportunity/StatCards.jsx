const StatCards = ({ stats = [], onSelectStat, selectedStatId }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 md:gap-5 w-full">
      {stats.map((card, idx) => {
        const isActive = selectedStatId === card.id;

        return (
          <div
            key={card.id || idx}
            role="button"
            tabIndex={0}
            onClick={() => onSelectStat?.(card.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectStat?.(card.id);
              }
            }}
            className={`bg-white rounded-xl border p-3.5 sm:p-4 shadow-2xs flex flex-col justify-between h-[90px] relative overflow-hidden group cursor-pointer transition-all ${
              isActive
                ? "border-blue-500 bg-blue-50/20 shadow-xs"
                : "border-slate-200/90 hover:border-blue-200 hover:shadow-xs"
            }`}
          >
            {/* Top Row: Label */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500 text-xs font-semibold tracking-wide truncate">
                {card.label}
              </span>
            </div>

            {/* Bottom Row: Value */}
            <div className="flex items-end justify-between gap-2">
              <span className="text-2xl font-medium text-slate-900 tracking-tight leading-none">
                {card.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;