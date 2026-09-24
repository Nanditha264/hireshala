import { Pencil } from "lucide-react";

export const DetailItem = ({ label, value }) => {
  return (
    <div className="min-w-0">
      <p className="text-[11px] sm:text-xs font-medium text-[#9CA3AF] mb-1">
        {label}
      </p>
      <p className="font-inter font-semibold text-[14px] leading-[20px] tracking-[0px] text-[#1F2937] break-words">
        {value || "—"}
      </p>
    </div>
  );
};

export const ProfileSection = ({
  title,
  icon: Icon,
  logo,
  onEdit,
  children,
  headerMargin = "mb-7",
}) => {
  return (
    <section className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs transition-all">
      {/* Section Header */}
      <div className={`flex items-center justify-between gap-3 ${headerMargin}`}>
        <div className="flex items-center gap-2.5 min-w-0">
          {logo ? (
            <img
              src={
                typeof logo === "string"
                  ? logo
                  : URL.createObjectURL(logo)
              }
              alt={`${title} Logo`}
              className="w-7 h-7 rounded-md object-cover border border-slate-200 shrink-0"
            />
          ) : (
            Icon && (
              <Icon
                size={21}
                strokeWidth={1.8}
                className="text-[#657180] shrink-0"
              />
            )
          )}
          <h2 className="text-sm sm:text-base font-semibold text-[#3B414A]">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="h-8 px-3 shrink-0 border border-[#3B82F6] rounded-lg flex items-center gap-1.5 text-xs font-semibold text-[#3B82F6] hover:bg-blue-50 transition-colors cursor-pointer"
        >
          <Pencil size={14} />
          Edit
        </button>
      </div>

      {children}
    </section>
  );
};
