import React from "react";

const NotificationTabs = ({ activeTab = "all", setActiveTab }) => {
  return (
    <div className="flex items-center gap-3 mb-6">
      {/* All Tab */}
      <button
        type="button"
        onClick={() => setActiveTab?.("all")}
        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
          activeTab === "all"
            ? "bg-[#0A4CB5] text-white shadow-md"
            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
        }`}
      >
        All
      </button>

      {/* Unread Tab */}
      <button
        type="button"
        onClick={() => setActiveTab?.("unread")}
        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
          activeTab === "unread"
            ? "bg-[#0A4CB5] text-white shadow-md"
            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
        }`}
      >
        Unread
      </button>
    </div>
  );
};

export default NotificationTabs;
