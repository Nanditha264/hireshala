import React, { useState, useMemo, useCallback } from "react";
import toast from "react-hot-toast";
import { RotateCcw, Save, SlidersHorizontal } from "lucide-react";
import { initialPricingData } from "./data/pricingControlsData";
import { AdminPageHeader } from "../../../components/admin/common";
import PricingCard from "./components/PricingCard";
import EditPricingModal from "./components/EditPricingModal";

export default function PricingControls() {
  const [pricingData, setPricingData] = useState(() => {
    try {
      const saved = localStorage.getItem("hireshala_pricing_controls");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback to initial
    }
    return initialPricingData;
  });

  const [activeModalSection, setActiveModalSection] = useState(null);

  const handleEdit = useCallback((sectionData) => {
    setActiveModalSection(sectionData);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModalSection(null);
  }, []);

  const handleSaveSection = useCallback((updatedSection) => {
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
    toast.success(`${updatedSection.title} settings updated`);
  }, []);

  const handleQuickToggle = useCallback((sectionId) => {
    setPricingData((prev) => {
      const target = prev[sectionId];
      if (!target) return prev;
      const updated = {
        ...prev,
        [sectionId]: {
          ...target,
          isAvailable: !target.isAvailable,
        },
      };
      try {
        localStorage.setItem("hireshala_pricing_controls", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to persist toggle:", e);
      }
      toast.success(`${target.title} is now ${!target.isAvailable ? "Active" : "Disabled"}`);
      return updated;
    });
  }, []);

  const handleReset = useCallback(() => {
    setPricingData(initialPricingData);
    try {
      localStorage.removeItem("hireshala_pricing_controls");
    } catch {
      // ignore
    }
    toast.success("Settings reset to defaults");
  }, []);

  const handleSaveChangesAll = useCallback(() => {
    try {
      localStorage.setItem("hireshala_pricing_controls", JSON.stringify(pricingData));
      toast.success("All pricing settings saved successfully");
    } catch (e) {
      toast.error("Failed to save settings");
    }
  }, [pricingData]);

  // Dynamically group items
  const recruiterCards = useMemo(
    () => Object.values(pricingData).filter((item) => item.section === "recruiter"),
    [pricingData]
  );

  const candidateCards = useMemo(
    () => Object.values(pricingData).filter((item) => item.section === "candidate"),
    [pricingData]
  );

  return (
    <div className="space-y-5 pb-12 font-['Inter',sans-serif] max-w-7xl mx-auto">
      {/* Reusable Clean Light Header */}
      <AdminPageHeader
        title="Pricing Controls"
        subtitle="Manage platform monetization limits, job posting quotas, and candidate career program pricing."
        icon={SlidersHorizontal}
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-normal text-slate-600 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={handleSaveChangesAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#005DF6] hover:bg-blue-700 rounded-lg shadow-2xs transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save All</span>
            </button>
          </div>
        }
      />

      {/* Section 1: Recruiter Pricing (Dynamic) */}
      {recruiterCards.length > 0 && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-semibold text-slate-800">
              Recruiter pricing
            </h2>
            <span className="text-xs font-light text-slate-400">
              {recruiterCards.length} {recruiterCards.length === 1 ? "section" : "sections"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {recruiterCards.map((card) => (
              <PricingCard
                key={card.id}
                data={card}
                onEdit={handleEdit}
                onToggle={handleQuickToggle}
              />
            ))}
          </div>
        </div>
      )}

      {/* Section 2: Candidate Programs & Services (Dynamic) */}
      {candidateCards.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-semibold text-slate-800">
              Candidate programs & services
            </h2>
            <span className="text-xs font-light text-slate-400">
              {candidateCards.length} {candidateCards.length === 1 ? "section" : "sections"}
            </span>
          </div>

          <div className="space-y-3.5">
            {candidateCards.map((card) => (
              <PricingCard
                key={card.id}
                data={card}
                onEdit={handleEdit}
                onToggle={handleQuickToggle}
              />
            ))}
          </div>
        </div>
      )}

      {/* Dynamic Edit Modal */}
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
