import React, { memo } from "react";
import { Download, Plus } from "lucide-react";

const ManagedHiringHeader = memo(function ManagedHiringHeader({
  onAddHr,
  onExport,
}) {
  return (
    <div className="flex items-center justify-end gap-2.5">


      <button
        type="button"
        onClick={onAddHr}
        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#005DF6] hover:bg-[#004ECC] text-white rounded-lg text-xs font-normal shadow-xs hover:shadow transition-all cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5 text-white" />
        <span>Add HR Account</span>
      </button>
    </div>
  );
});

export default ManagedHiringHeader;
