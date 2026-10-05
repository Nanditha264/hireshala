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
          className="w-full sm:w-auto bg-gradient-to-r from-[#003996] to-[#005DF6] hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm shadow-sm transition-all"
        >
          <span>+ Post Job / Internship</span>
          <ChevronDown
            className={`w-4 h-4 ml-1 transition-transform ${
              isPostDropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isPostDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden">
            <button
              type="button"
              onClick={() => {
                setIsPostDropdownOpen(false);
                navigate("/recruiter/post-job");
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium text-left"
            >
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span>Post New Job</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPostDropdownOpen(false);
                navigate("/recruiter/post-internship");
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-600 transition-colors font-medium text-left"
            >
              <GraduationCap className="w-4 h-4 text-purple-600" />
              <span>Post New Internship</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsHeader;
