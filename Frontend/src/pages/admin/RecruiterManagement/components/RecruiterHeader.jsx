import { Plus } from "lucide-react";

const RecruiterHeader = () => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-inter text-sm text-[#6A7282] leading-5">
        Manage recruiter accounts, monitor their hiring performance
      </p>

      <button
  type="button"
  className="flex w-fit shrink-0 items-center justify-center gap-2 rounded-md bg-gradient-to-b from-[#003996] to-[#005DF6] px-3 py-2 font-inter text-xs font-medium text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-[1px] cursor-pointer hover:shadow-[0_6px_14px_rgba(0,93,246,0.25)] hover:brightness-105 active:translate-y-0 sm:px-4 sm:text-sm"
>
  <Plus
    size={18}
    strokeWidth={2.5}
    className="shrink-0 transition-transform duration-300 group-hover:scale-105"
  />
  <span>Add Recruiter</span>
</button>
    </div>
  );
};

export default RecruiterHeader;