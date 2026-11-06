import { useState, Suspense } from "react";
import { Outlet } from "react-router-dom";

import AdminHeader from "../components/layout/TopHeader/AdminHeader";
import AdminSidebar from "../components/layout/Sidebar/AdminSidebar";
import Loader from "../components/Common_ui/Loader/Loader";

export default function AdminLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsMobileSidebarOpen((prev) => !prev);
  };

  return (
    <div className="h-screen w-full flex flex-col relative overflow-hidden bg-[#F3F4F6] font-inter">
      
      {/* Header */}
      <AdminHeader toggleSidebar={toggleSidebar} />

      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Desktop Sidebar */}
        <div className="hidden lg:block h-full">
          <AdminSidebar />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full h-full p-4 md:p-6 overflow-y-auto bg-[#F5F8FD] overflow-x-hidden font-['Inter',sans-serif] text-slate-800">
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center min-h-[350px]">
                <Loader />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          
          {/* Backdrop */}
          <button
            type="button"
            className="fixed inset-0 w-full h-full bg-black/50 cursor-default"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Close sidebar overlay"
          />

          {/* Sidebar Drawer */}
          <div className="relative z-10 w-[304px] h-full bg-white shadow-xl animate-in slide-in-from-left duration-300">
            <AdminSidebar
              closeSidebar={() => setIsMobileSidebarOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}