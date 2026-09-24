import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import PostLoginHeader from "../pages/Candidate/Dashboard/component/PostLoginHeader";
import PostLoginSidebar from "../pages/Candidate/Dashboard/component/PostLoginSidebar";

export default function CandidateLayout() {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const getHeaderTitle = () => {
    const p = location.pathname;
    if (p.includes("internship-program")) return "Premium Internship Program";
    if (p.includes("corporate-launchpad")) return "Corporate Launchpad";
    if (p.includes("career-guidance")) return "Career Guidance";
    if (p.includes("applications")) return "";
    if (p.includes("internships")) return "Internships";
    if (p.includes("explore-opprtunity")) return "Internships";
    if (p.includes("job-openings")) return "Job Openings";
    if (p.includes("explore-job")) return "Job Openings";
    if (p.includes("go-premium")) return "Go Premium";
    if (p.includes("settings")) return "Settings";
    if (p.includes("profile")) return "My Profile";
    if (p.includes("contact-us")) return "Contact Support";
    return "Dashboard";
  };

  return (
    <div className="flex min-h-screen bg-[#F3F4F6] font-inter w-full relative">
      {/* Sidebar */}
      <PostLoginSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full min-h-screen relative">
        <PostLoginHeader title={getHeaderTitle()} isOpen={isSidebarOpen} onToggle={toggleSidebar} />
        <main className="flex-1 w-full">
          <Outlet context={{ isSidebarOpen, setIsSidebarOpen, toggleSidebar }} />
        </main>
      </div>
    </div>
  );
}