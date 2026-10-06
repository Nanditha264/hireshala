import { useState } from "react";
import { Outlet } from "react-router-dom";
import RecuriterNavbar from "../pages/recruiter/Navbar/RecuriterNavbar";
import RecruiterSidebar from "../components/layout/Sidebar/RecruiterSidebar";

export default function RecruiterLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-[#F8FAFC] font-inter w-full flex flex-col relative">
      <RecuriterNavbar
        toggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      <div className="flex flex-1 overflow-hidden relative">

        {/* Desktop Sidebar */}
        <div className="hidden md:block h-full">
          <RecruiterSidebar />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full h-full p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay (Only rendered when open) */}
      {isMobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <button
            type="button"
            className="fixed inset-0 w-full h-full bg-black/50 transition-opacity cursor-default"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Close sidebar overlay"
          />
          {/* Sidebar Drawer */}
          <div className="relative w-[260px] h-full bg-white shadow-xl animate-in slide-in-from-left duration-300">
            <RecruiterSidebar closeSidebar={() => setIsMobileSidebarOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
