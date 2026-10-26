import React from 'react';
import { Search, RotateCcw, Download, X } from 'lucide-react';
import CustomStatusSelect from './CustomStatusSelect.jsx';
import CustomDateInput from './CustomDateInput.jsx';

export default function TableToolbar({
  search = "",
  onSearchChange,
  statusValue,
  onStatusChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  onReset,
  onExport,
  onReset,
}) {
  const [isTimeCycleOpen, setIsTimeCycleOpen] = useState(false);
  const timeCycleRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (timeCycleRef.current && !timeCycleRef.current.contains(e.target)) {
        setIsTimeCycleOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const timeCycleOptions = ["Newest", "Oldest"];

  return (
    <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-1">
      {/* Search Input */}
      <div className="w-full sm:w-[320px] lg:w-[360px] shrink-0">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, unique ID, email ID or mobile no..."
            className="w-full h-10 pl-10 pr-9 text-xs sm:text-[13px] rounded-xl border border-slate-200 bg-white placeholder-[#94A3B8] text-slate-800 outline-none hover:border-slate-300 focus:border-[#0A58D0] focus:ring-2 focus:ring-[#0A58D0]/10 transition-all shadow-2xs"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="w-5 h-5 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 absolute right-3 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filters: Status & Enquiry Date (From / To) & Action Buttons */}
      <div className="flex flex-wrap items-end gap-3 sm:gap-4">
        {/* Status Dropdown */}
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-700 leading-tight">
            Status
          </span>
          <div className="flex flex-col gap-1 mt-1.5">
            <span className="text-[11px] font-medium text-transparent select-none leading-none">
              &nbsp;
            </span>
            <CustomStatusSelect
              value={statusValue}
              onChange={onStatusChange}
              options={['All', 'Pending', 'Resolved']}
            />
          </div>
        </div>

        {/* Enquiry Date Range: From & To */}
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-700 leading-tight">
            Enquiry Date
          </span>
          <div className="flex items-center gap-2 mt-1.5">
            {/* From Box */}
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 leading-none">
                From
              </span>
              <CustomDateInput
                value={fromDate}
                onChange={onFromDateChange}
                placeholder="DD/MM/YYYY"
              />
            </div>

            {/* To Box */}
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 leading-none">
                To
              </span>
              <CustomDateInput
                value={toDate}
                onChange={onToDateChange}
                placeholder="DD/MM/YYYY"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons: Reset & Export */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReset}
            className="h-10 inline-flex items-center gap-1.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] rounded-xl text-xs sm:text-[13px] font-semibold text-slate-700 shadow-2xs transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onExport}
            className="h-10 inline-flex items-center gap-1.5 px-5 bg-[#0A58D0] hover:bg-[#0848AA] active:scale-[0.98] text-white rounded-xl text-xs sm:text-[13px] font-semibold shadow-xs hover:shadow transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-white" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>
  );
}