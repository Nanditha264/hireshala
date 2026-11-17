
import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { initialPricingData } from "./data/pricingControlsData";
import PricingCard from "./components/PricingCard";
import EditPricingModal from "./components/EditPricingModal";
import {
  getAdminPricingModels,
  updateAdminPricingModel,
} from "../../../services/programPricing.service";

const PROGRAM_KEYS = {
  internshipProgram: "INTERNSHIP_PROGRAM",
  corporateLaunchpad: "CAREER_LAUNCHPAD",
};

const mapApiPricingToSection = (pricing, sectionId) => {
  if (sectionId === "internshipProgram") {
    return {
      title: pricing.name,
      programName: pricing.name,
      programAmount: pricing.price ?? "",
      selectionTimeline: pricing.selectionTimeline ?? "",
      description: pricing.description ?? "",
      isAvailable: pricing.isActive,
      disabledDescription: pricing.disabledDescription ?? "",
    };
  }

  return {
    title: pricing.name,
    programName: pricing.name,
    totalAmount: pricing.price ?? "",
    programDuration: pricing.programDuration ?? "",
    registrationCharge: pricing.registrationCharge ?? 0,
    candidateWaitlist: pricing.candidateWaitlist ?? 500,
    deploymentCommitment: pricing.deploymentCommitment ?? 60,
    description: pricing.description ?? "",
    isAvailable: pricing.isActive,
    disabledDescription: pricing.disabledDescription ?? "",
  };
};

const buildApiPayload = (sectionId, section) => {
  const payload = {
    name: section.programName?.trim() || section.title,
    description: section.description?.trim() || "",
    price:
      sectionId === "internshipProgram"
        ? Number(section.programAmount)
        : Number(section.totalAmount),
    isActive: Boolean(section.isAvailable),
    disabledDescription: section.disabledDescription?.trim() || "",
  };

  if (sectionId === "internshipProgram") {
    payload.selectionTimeline = Number(section.selectionTimeline);
  }

  if (sectionId === "corporateLaunchpad") {
  payload.programDuration = Number(section.programDuration);
  payload.registrationCharge = Number(section.registrationCharge);
  payload.candidateWaitlist = Number(section.candidateWaitlist);
  payload.deploymentCommitment = Number(section.deploymentCommitment);
}

  return payload;
};

export default function PricingControls() {
  const [pricingData, setPricingData] = useState(() => {
    try {
      const saved = localStorage.getItem("hireshala_pricing_controls");
      return saved
        ? { ...initialPricingData, ...JSON.parse(saved) }
        : initialPricingData;
    } catch (error) {
      console.error("Failed to read pricing controls:", error);
      return initialPricingData;
    }
  });

  const [activeModalSection, setActiveModalSection] = useState(null);
  const [pricingIds, setPricingIds] = useState({});
  const [loading, setLoading] = useState(true);

  const persistLocalPricing = (updated) => {
    try {
      localStorage.setItem(
        "hireshala_pricing_controls",
        JSON.stringify(updated)
      );
    } catch (error) {
      console.error("Failed to persist pricing controls:", error);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadPricing = async () => {
      try {
        const models = await getAdminPricingModels();

        if (!isMounted) return;

        const nextPricingData = { ...pricingData };
        const nextPricingIds = {};

        models.forEach((model) => {
          const sectionId = Object.keys(PROGRAM_KEYS).find(
            (id) => PROGRAM_KEYS[id] === model.key
          );

          if (!sectionId) return;

          nextPricingIds[sectionId] = model._id;

          nextPricingData[sectionId] = {
            ...nextPricingData[sectionId],
            ...mapApiPricingToSection(model, sectionId),
          };
        });

        setPricingData(nextPricingData);
        setPricingIds(nextPricingIds);
      } catch (error) {
        console.error("Failed to load admin pricing models:", error);
        toast.error("Could not load Career Program pricing from the server.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    void loadPricing();

    return () => {
      isMounted = false;
    };
    // Load server pricing once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEdit = useCallback((sectionData) => {
    setActiveModalSection(sectionData);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModalSection(null);
  }, []);

  const handleSaveSection = useCallback(
    async (updatedSection) => {
      const sectionId = updatedSection.id;
      const pricingId = pricingIds[sectionId];

      try {
        if (PROGRAM_KEYS[sectionId]) {
          if (!pricingId) {
            toast.error(
              "Pricing record was not found. Refresh the page and try again."
            );
            return;
          }

          const payload = buildApiPayload(sectionId, updatedSection);

          await updateAdminPricingModel(pricingId, payload);

          setPricingData((prev) => ({
            ...prev,
            [sectionId]: updatedSection,
          }));

          toast.success(`${updatedSection.title} settings updated`);
        } else {
          setPricingData((prev) => {
            const updated = {
              ...prev,
              [sectionId]: updatedSection,
            };

            persistLocalPricing(updated);
            return updated;
          });

          toast.success(`${updatedSection.title} settings updated`);
        }

        setActiveModalSection(null);
      } catch (error) {
        console.error("Failed to update pricing:", error);
        toast.error(
          error.response?.data?.message || "Failed to update pricing settings."
        );
      }
    },
    [pricingIds]
  );

  const handleQuickToggle = useCallback(
    async (sectionId) => {
      const target = pricingData[sectionId];
      if (!target) return;

      const nextAvailability = !target.isAvailable;

      try {
        if (PROGRAM_KEYS[sectionId]) {
          const pricingId = pricingIds[sectionId];

          if (!pricingId) {
            toast.error(
              "Pricing record was not found. Refresh the page and try again."
            );
            return;
          }

          await updateAdminPricingModel(pricingId, {
            isActive: nextAvailability,
          });
        }

        setPricingData((prev) => {
          const updated = {
            ...prev,
            [sectionId]: {
              ...prev[sectionId],
              isAvailable: nextAvailability,
            },
          };

          if (!PROGRAM_KEYS[sectionId]) {
            persistLocalPricing(updated);
          }

          return updated;
        });

        toast.success(
          `${target.title} is now ${nextAvailability ? "Active" : "Disabled"}`
        );
      } catch (error) {
        console.error("Failed to update service availability:", error);
        toast.error(
          error.response?.data?.message ||
            "Could not update service availability."
        );
      }
    },
    [pricingData, pricingIds]
  );

  const recruiterCards = useMemo(
    () =>
      Object.values(pricingData).filter(
        (item) => item.section === "recruiter"
      ),
    [pricingData]
  );

  const candidateCards = useMemo(
    () =>
      Object.values(pricingData).filter(
        (item) => item.section === "candidate"
      ),
    [pricingData]
  );

  if (loading) {
    return (
      <div className="py-10 text-center text-sm text-slate-500">
        Loading pricing settings...
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-12 font-['Inter',sans-serif] max-w-7xl mx-auto">
      {recruiterCards.length > 0 && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-semibold text-slate-800">
              Recruiter pricing
            </h2>
            <span className="text-xs font-light text-slate-400">
              {recruiterCards.length}{" "}
              {recruiterCards.length === 1 ? "section" : "sections"}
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

      {candidateCards.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-semibold text-slate-800">
              Candidate programs & services
            </h2>
            <span className="text-xs font-light text-slate-400">
              {candidateCards.length}{" "}
              {candidateCards.length === 1 ? "section" : "sections"}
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
