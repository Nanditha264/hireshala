import React, { memo } from "react";
import { Briefcase, Plus } from "lucide-react";
import { AdminPageHeader } from "../../../../components/admin/common";

const RecruiterHeader = () => {
  return (
    <AdminPageHeader
      title="Recruiter Account Management"
      subtitle="Manage recruiter accounts, monitor job postings, and verify employer organizations."
      icon={Briefcase}
      actions={
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#005DF6] hover:bg-[#004ECC] px-3.5 py-2 text-xs font-medium text-white shadow-2xs transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Recruiter</span>
        </button>
      }
    />
  );
};

export default memo(RecruiterHeader);