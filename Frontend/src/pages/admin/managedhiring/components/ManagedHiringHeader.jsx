import { memo } from "react";
import { Plus } from "lucide-react";
import { AdminPageHeader } from "../../../../components/admin/common";

const ManagedHiringHeader = memo(function ManagedHiringHeader({ onAddHr }) {
  return (
    <AdminPageHeader
      variant="plain"
      actions={
        <button
          type="button"
          onClick={onAddHr}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs hover:shadow transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 text-white" />
          <span>Add HR Account</span>
        </button>
      }
    />
  );
});

export default ManagedHiringHeader;
