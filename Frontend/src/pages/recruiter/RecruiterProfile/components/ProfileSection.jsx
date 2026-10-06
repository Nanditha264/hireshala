import { Pencil } from "lucide-react";

export const DetailItem = ({ label, value }) => {
  return (
    <div className="min-w-0">
      <p className="text-[11px] sm:text-xs font-medium text-slate-400 mb-1">
        {label}
      </p>
      <p className="text-sm font-medium leading-5 text-slate-800 break-words">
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
  headerMargin = "mb-6",
}) => {
  return (
    <section className="bg-white border border-slate-200/90 rounded-xl p-5 sm:p-6 shadow-2xs transition-all">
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
                size={20}
                strokeWidth={1.75}
                className="text-slate-500 shrink-0"
              />
            )
          )}
          <h2 className="text-sm sm:text-base font-semibold text-slate-800">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="h-8 px-3 shrink-0 border border-blue-600 rounded-lg flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
        >
          <Pencil size={13} />
          Edit
        </button>
      </div>

      {children}
    </section>
  );
};
