import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Briefcase, GraduationCap, ChevronDown } from "lucide-react";

const DashboardHeader = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
          Recruiter Dashboard
        </h1>
        <p className="text-[#6B7280] text-sm sm:text-[15px] mt-1">
          Manage your jobs, internships and candidates from one place.
        </p>
      </div>

      {/* Post Job / Internship Button with Dropdown */}
      <div className="relative shrink-0" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="text-white px-5 py-2.5 rounded-lg font-medium text-[14px] flex items-center justify-center gap-2 transition-opacity hover:opacity-90 w-full md:w-auto cursor-pointer shadow-sm shrink-0"
          style={{
            background: "linear-gradient(180deg, #003996 0%, #005DF6 100%)",
          }}
        >
          <Plus size={18} />
          Post Job / Internship
          <ChevronDown
            size={15}
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                navigate("/recruiter/post-job");
              }}
              className="w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-sm text-[#111827] font-medium cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#005DF6] flex items-center justify-center shrink-0">
                <Briefcase size={16} />
              </div>
              <div>
                <div>Post a Job</div>
                <div className="text-xs text-gray-500 font-normal">
                  Create full-time or part-time job
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                navigate("/recruiter/post-internship");
              }}
              className="w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-sm text-[#111827] font-medium cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0">
                <GraduationCap size={16} />
              </div>
              <div>
                <div>Post an Internship</div>
                <div className="text-xs text-gray-500 font-normal">
                  Hire interns for your projects
                </div>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(DashboardHeader);
