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
    <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
      <div className="w-full sm:w-auto">
        <h1 className="text-3xl sm:text-3xl font-bold text-[#012C95]">Post an Opportunity</h1>
        <p className="text-base sm:text-lg text-gray-500 mt-2">{subtitle}</p>
      </div>
      {showTabs && (
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onTabChange && onTabChange('jobs')}
            className={`flex-1 sm:flex-none justify-center px-6 cursor-pointer sm:px-8 py-2.5 rounded-lg text-base font-semibold transition-all border ${
              activeTab === 'jobs'
                ? 'bg-gradient-to-r from-[#003996] to-[#005DF6] text-white border-transparent shadow-[0_6px_16px_rgba(0,89,246,0.22)]'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50'
            }`}
          >
            Jobs
          </button>
          <button
            type="button"
            onClick={() => onTabChange && onTabChange('internship')}
            className={`flex-1 cursor-pointer sm:flex-none justify-center px-6 sm:px-8 py-2.5 rounded-lg text-base font-semibold transition-all border ${
              activeTab === 'internship'
                ? 'bg-gradient-to-r from-[#003996] to-[#005DF6] text-white border-transparent shadow-[0_6px_16px_rgba(0,89,246,0.22)]'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50 cursor-pointer'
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

