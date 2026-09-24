import { useState } from "react";
import { applicationTabs } from "../data/applicationData";
import ApplicationList from "./ApplicationList";
const ApplicationTabs = ({ applications = [] }) => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredApplications = (() => {
    // Step 1: filter by tab
    const byTab =
      activeTab === "all"
        ? applications
        : applications.filter(
            (app) => app.type?.trim().toLowerCase() === activeTab.trim().toLowerCase()
          );

    // Step 2: sort so "selected" cards (Accept/Decline) always appear first
    return [...byTab].sort((a, b) => {
      const aSelected = typeof a.status === "string" && a.status.trim().toLowerCase() === "selected";
      const bSelected = typeof b.status === "string" && b.status.trim().toLowerCase() === "selected";
      if (aSelected && !bSelected) return -1;
      if (!aSelected && bSelected) return 1;
      return 0;
    });
  })();
  return (
    <div className="w-full">
      {/* Applications Header */} <div className="flex w-full items-center justify-between gap-4 mt-1 max-sm:flex-col max-sm:items-start max-sm:gap-3">
        {/* Positions Applied */} <div className="flex items-center gap-3 whitespace-nowrap tracking-wider">
          <h2 className="text-sm font-hanken font-semibold text-[#1E293B] max-sm:text-[12px]"> POSITIONS APPLIED </h2>
          <span className="text-sm font-hanken text-[#64748B] whitespace-nowrap max-sm:text-[12px]" > {applications.length} TOTAL</span>
        </div>
       {/* Application Tabs */} <div className=" flex items-center overflow-x-auto rounded-lg border border-gray-200 bg-white p-1 max-sm:w-full max-sm:overflow-hidden" >
          {applicationTabs.map((tab) => (
            <button type="button" key={tab.id} onClick={() => setActiveTab(tab.id)} className={` shrink-0 whitespace-nowrap rounded-md px-4 py-1 text-sm font-medium font-hanken transition-colors max-sm:flex-1 max-sm:px-3 max-sm:py-1 max-sm:text-[12px] ${ activeTab === tab.id ? "bg-[#013280] text-white" : "text-gray-600 hover:bg-gray-100"} `}>{tab.label} </button>))}
        </div> </div>
      {/* Application List */} <div className="mt-2"> <ApplicationList applications={filteredApplications} /> </div> </div> );};
export default ApplicationTabs;