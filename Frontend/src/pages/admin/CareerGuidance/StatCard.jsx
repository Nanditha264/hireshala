const StatCard = ({
  label,
  icon: Icon,
  value,
  iconBg,
  iconColor,
}) => (
  <div className="flex min-h-[110px] w-full min-w-0 items-center rounded-2xl border border-slate-100 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5">
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${iconBg}`}
    >
      <Icon
        size={24}
        strokeWidth={1.8}
        className={iconColor}
      />
    </div>

    <div className="ml-4 flex min-w-0 flex-col sm:ml-5">
      <span className="mb-1 text-[12px] font-medium leading-tight text-slate-500 sm:text-[13px]">
        {label}
      </span>

      <span className="text-[26px] font-bold leading-tight text-[#1E293B] sm:text-[30px]">
        {value}
      </span>
    </div>
  </div>
);

export default StatCard;