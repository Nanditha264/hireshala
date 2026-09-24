import { FileText, Trash2, Upload } from "lucide-react";

const UploadedFileCard = ({ file, onRemove, onChangeFile }) => {
  return (
    <div className="w-full h-full px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-[#EAF1FF] flex items-center justify-center shrink-0">
          <FileText size={22} className="text-[#2563EB]" />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm sm:text-[15px] font-semibold text-[#111827] truncate">
            {file?.name || "Uploaded Resume"}
          </h3>

          <p className="text-xs text-[#6B7280]">
            {file?.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "Uploaded Resume"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {onChangeFile && (
          <button
            type="button"
            onClick={onChangeFile}
            className="px-3 py-1.5 rounded-lg border border-[#2554E0] text-[#2554E0] hover:bg-[#2554E0]/10 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
          >
            <Upload size={14} />
            <span>Upload New</span>
          </button>
        )}

        <button
          type="button"
          onClick={onRemove}
          title="Remove resume"
          className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition flex items-center justify-center cursor-pointer"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default UploadedFileCard;
