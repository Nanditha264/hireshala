import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, ChevronDown, Briefcase, GraduationCap } from "lucide-react";

const JobsHeader = () => {
  const navigate = useNavigate();
  const [isPostDropdownOpen, setIsPostDropdownOpen] = useState(false);
  const postRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (postRef.current && !postRef.current.contains(e.target)) {
        setIsPostDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
          My Jobs & Internships
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          Create and manage your company's hiring opportunities.
        </p>
      </div>

      {/* Post Job/Internship Button */}
      <div className="relative" ref={postRef}>
        <button
          type="button"
          onClick={() => setIsPostDropdownOpen((prev) => !prev)}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-3.5 h-9 rounded-lg flex items-center justify-center gap-2 text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
        >
          <Plus size={15} />
          <span>Post Opportunity</span>
          <ChevronDown size={13} className={`transition-transform duration-150 ${isPostDropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {isPostDropdownOpen && (
          <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-slate-200/90 rounded-lg shadow-lg z-50 py-1 overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setIsPostDropdownOpen(false);
                navigate('/recruiter/post-job');
              }}
              className="w-full text-left px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-medium flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Briefcase size={14} className="text-blue-600" />
              <span>Post a Job</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPostDropdownOpen(false);
                navigate('/recruiter/post-internship');
              }}
              className="w-full text-left px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-medium flex items-center gap-2 cursor-pointer transition-colors"
            >
              <GraduationCap size={14} className="text-emerald-600" />
              <span>Post an Internship</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsHeader;
