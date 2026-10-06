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
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Jobs &amp; Internships
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage all your posted jobs and internships.
        </p>
      </div>

      {/* Post Job/Internship Button */}
      <div className="relative" ref={postRef}>
        <button
          type="button"
          onClick={() => setIsPostDropdownOpen((prev) => !prev)}
          className="w-full sm:w-auto bg-gradient-to-r from-[#003996] to-[#005DF6] hover:brightness-110 text-white font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm shadow-sm transition-all cursor-pointer active:scale-95"
        >
          <Plus size={16} strokeWidth={2.5} />
          <span>Post Job / Internship</span>
          <ChevronDown
            className={`w-4 h-4 ml-0.5 transition-transform duration-200 ${
              isPostDropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isPostDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-60 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => {
                setIsPostDropdownOpen(false);
                navigate("/recruiter/post-job");
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50/70 hover:text-[#003996] transition-colors font-medium text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#003996] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Briefcase size={16} />
              </div>
              <div>
                <div className="font-semibold text-slate-900 group-hover:text-[#003996] transition-colors">
                  Post a Job
                </div>
                <div className="text-xs text-slate-400 font-normal">
                  Full-time or part-time opening
                </div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPostDropdownOpen(false);
                navigate("/recruiter/post-internship");
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-purple-50/70 hover:text-purple-600 transition-colors font-medium text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <GraduationCap size={16} />
              </div>
              <div>
                <div className="font-semibold text-slate-900 group-hover:text-[#7C3AED] transition-colors">
                  Post an Internship
                </div>
                <div className="text-xs text-slate-400 font-normal">
                  Hire interns for projects
                </div>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsHeader;
