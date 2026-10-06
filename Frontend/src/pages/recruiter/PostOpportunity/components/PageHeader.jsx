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
    <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between mb-5 sm:mb-6 gap-3 sm:gap-4">
      <div className="w-full sm:w-auto">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Post an Opportunity</h1>
        <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1">{subtitle}</p>
      </div>
      {showTabs && (
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onTabChange && onTabChange('jobs')}
            className={`flex-1 sm:flex-none justify-center px-4 h-9 rounded-lg text-xs sm:text-sm font-medium transition-colors border cursor-pointer ${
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
            className={`flex-1 cursor-pointer sm:flex-none justify-center px-4 h-9 rounded-lg text-xs sm:text-sm font-medium transition-colors border ${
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

