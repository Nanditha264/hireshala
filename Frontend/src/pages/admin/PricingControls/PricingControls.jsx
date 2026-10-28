import React, { useState } from "react";
import toast from "react-hot-toast";
import { RotateCcw, Save, Info } from "lucide-react";
import { initialPricingData } from "./data/pricingControlsData";
import PricingCard from "./components/PricingCard";
import EditPricingModal from "./components/EditPricingModal";

export default function PricingControls() {
  const [pricingData, setPricingData] = useState(() => {
    try {
      const saved = localStorage.getItem("hireshala_pricing_controls");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback to initial
    }
    return initialPricingData;
  });

  const [activeModalSection, setActiveModalSection] = useState(null);

  const handleEdit = (sectionData) => {
    setActiveModalSection(sectionData);
  };

  const handleCloseModal = () => {
    setActiveModalSection(null);
  };

  const handleSaveSection = (updatedSection) => {
    setPricingData((prev) => {
      const updated = {
        ...prev,
        [updatedSection.id]: updatedSection,
      };
      try {
        localStorage.setItem("hireshala_pricing_controls", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save pricing configuration:", e);
      }
      return updated;
    });
    toast.success(`${updatedSection.title} settings updated!`);
  };

  const handleReset = () => {
    setPricingData(initialPricingData);
    try {
      localStorage.removeItem("hireshala_pricing_controls");
    } catch {
      // ignore
    }
    toast.success("Settings reset to demo defaults");
  };

  const handleSaveChangesAll = () => {
    try {
      localStorage.setItem("hireshala_pricing_controls", JSON.stringify(pricingData));
      toast.success("All pricing settings saved successfully!");
    } catch (e) {
      toast.error("Failed to save settings");
    }
  };

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif] max-w-7xl mx-auto">

      {/* Demo Configuration Banner */}
      <div className="rounded-xl border border-blue-200/60 bg-blue-50/40 p-4 text-slate-700 flex items-start gap-3">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5 text-xs">
          <span className="font-semibold text-slate-900 block sm:inline mr-1.5">
            Demo configuration
          </span>
          <span className="text-slate-600 font-normal">
            Settings are saved in this browser demo only. A backend connection is required to publish changes to live portals.
          </span>
        </div>
      </div>

      {/* Section 1: Recruiter Pricing */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Recruiter pricing
          </h2>
          <span className="text-xs font-medium text-slate-400">
            2 sections
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <PricingCard
            data={pricingData.freeJobPost}
            onEdit={handleEdit}
          />
          <PricingCard
            data={pricingData.paidJobPost}
            onEdit={handleEdit}
          />
        </div>
      </div>

      {/* Section 2: Candidate programs & services */}
      <div className="space-y-4 pt-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Candidate programs & services
          </h2>
          <span className="text-xs font-medium text-slate-400">
            4 sections
          </span>
        </div>

        <div className="space-y-4">
          <PricingCard
            data={pricingData.internshipProgram}
            onEdit={handleEdit}
          />
          <PricingCard
            data={pricingData.corporateLaunchpad}
            onEdit={handleEdit}
          />
          <PricingCard
            data={pricingData.careerSupport}
            onEdit={handleEdit}
          />
          <PricingCard
            data={pricingData.premiumOpportunities}
            onEdit={handleEdit}
          />
        </div>
      </div>

      {/* Edit Modal */}
      {activeModalSection && (
        <EditPricingModal
          section={activeModalSection}
          isOpen={Boolean(activeModalSection)}
          onClose={handleCloseModal}
          onSave={handleSaveSection}
        />
      )}
    </div>
  );
}
