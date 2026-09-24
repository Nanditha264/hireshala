import React from "react";
import { useLocation } from "react-router-dom";

/**
 * PlaceholderBlankPage
 * 
 * Renders a clean blank page displaying "This is [pageName] page"
 * for unintegrated student sidebar links.
 */
export default function PlaceholderBlankPage({ pageName }) {
  const location = useLocation();

  const getDerivedName = () => {
    if (pageName) return pageName;
    const p = location.pathname;
    if (p.includes("career-guidance")) return "career guidance";
    if (p.includes("applications")) return "applications";
    if (p.includes("internships")) return "internships";
    if (p.includes("job-openings")) return "job openings";
    if (p.includes("go-premium")) return "go premium";
    if (p.includes("settings")) return "settings";
    return "placeholder";
  };

  const name = getDerivedName();

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-140px)] p-8 bg-[#F3F4F6]">
      <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 max-w-lg w-full text-center flex flex-col items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-800">
          This is {name} page
        </h1>
        <p className="text-gray-500 text-sm">
          Route: <span className="font-mono text-blue-600 font-semibold bg-blue-50 px-2 py-1 rounded">{location.pathname}</span>
        </p>
        <p className="text-gray-400 text-xs mt-2 max-w-md text-center">
          This is a temporary blank page for <span className="font-semibold text-gray-600">{name}</span>.
        </p>
      </div>
    </div>
  );
}
