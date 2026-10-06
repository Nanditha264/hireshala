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
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
        >
          <Plus size={16} />
          <span>Post Job / Internship</span>
        </button>


      </div>
    </div>
  );
};

export default JobsHeader;
