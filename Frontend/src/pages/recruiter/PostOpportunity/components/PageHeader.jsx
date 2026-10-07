/**
 * PageHeader — "Post an Opportunity" heading, subtitle, and optional Jobs/Internships tab switcher.
 *
 * Props:
 *  - activeTab: 'jobs' | 'internship'
 *  - subtitle: string shown below the heading
 *  - onTabChange: (tab: 'jobs' | 'internship') => void
 *  - showTabs: boolean (default true)
 */
const PageHeader = ({ activeTab, subtitle, onTabChange, showTabs = true }) => {
  return (
    <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between mb-2.5 sm:mb-3 gap-2">
      <div className="w-full sm:w-auto">
        <h1 className="text-lg sm:text-xl font-semibold text-slate-900 tracking-tight">Post an Opportunity</h1>
        <p className="text-[11px] sm:text-xs text-slate-500 font-normal mt-0.5">{subtitle}</p>
      </div>
      {showTabs && (
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onTabChange && onTabChange('jobs')}
            className={`flex-1 sm:flex-none justify-center px-3 h-7 rounded-md text-xs font-medium transition-colors border cursor-pointer ${
              activeTab === 'jobs'
                ? 'bg-blue-600 text-white border-transparent shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50'
            }`}
          >
            Jobs
          </button>
          <button
            type="button"
            onClick={() => onTabChange && onTabChange('internship')}
            className={`flex-1 cursor-pointer sm:flex-none justify-center px-3 h-7 rounded-md text-xs font-medium transition-colors border ${
              activeTab === 'internship'
                ? 'bg-blue-600 text-white border-transparent shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50'
            }`}
          >
            Internships
          </button>
        </div>
      )}
    </div>
  );
};

export default PageHeader;

