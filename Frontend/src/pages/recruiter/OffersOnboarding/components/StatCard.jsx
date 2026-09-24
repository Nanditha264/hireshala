const StatCard = ({ icon: Icon, iconBg, iconColor, label, value }) => (
  <div className="flex min-h-[107px] cursor-pointer items-center gap-3 rounded-[16px] border border-transparent bg-white px-3.5 py-4 shadow-sm transition-all duration-300 sm:gap-4 sm:px-6 sm:hover:-translate-y-1 sm:hover:border-[#2166E8] sm:hover:shadow-[0_8px_24px_rgba(33,102,232,0.15)]">
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${iconBg}`}
    >
      <Icon
        strokeWidth={1.8}
        className={`size-5 sm:size-[30px] ${iconColor}`}
      />
    </div>

    <div className="min-w-0">
      <p className="whitespace-nowrap text-[12px] font-medium text-[#8A9DBB] sm:text-[13px]">
        {label}
      </p>

      <p className="mt-0.5 text-[30px] font-semibold leading-none text-[#18253A]">
        {value}
      </p>
    </div>
  </div>
);

export default StatCard;

