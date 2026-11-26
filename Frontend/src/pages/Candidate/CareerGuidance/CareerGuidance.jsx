import { useState, useEffect } from "react";
import MentorshipSpotlight from "./Components/MentorshipSpotlight";
import CareerSupportPlanCards from "./Components/CareerSupportPlanCards";
import { buildDynamicPlans } from "./Components/careerSupportPlans";
import CareerSupportDetails from "./Components/CareerSupportDetails";
import CareerSupportEnrollBanner from "./Components/CareerSupportEnrollBanner";
import CareerSupportDashboard from "./CareerSupportDashboard";
import {
  getCareerGuidancePlans,
  getMyBooking,
  getCareerDashboardData,
} from "../../../services/candidate/careerGuidanceApi";

const CareerGuidance = () => {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const loadCareerSupport = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        const [plansResponse, bookingResponse, dashboardResponse] =
          await Promise.all([
            getCareerGuidancePlans(),
            getMyBooking(),
            getCareerDashboardData(),
          ]);

        if (!plansResponse.success) {
          throw new Error(
            plansResponse.message || "Could not load Career Support plans.",
          );
        }
        if (!bookingResponse.success) {
          throw new Error(
            bookingResponse.message || "Could not verify your enrollment.",
          );
        }
        if (!dashboardResponse.success) {
          throw new Error(
            dashboardResponse.message ||
              "Could not verify your Career Support plan.",
          );
        }

        const apiPlans = plansResponse.data?.data;
        if (!Array.isArray(apiPlans)) {
          throw new TypeError(
            "The server returned an invalid Career Support plan list.",
          );
        }

        const dynamicPlans = buildDynamicPlans(apiPlans);
        const booking = bookingResponse.data?.data;
        const dashboard = dashboardResponse.data?.data;
        const isPaid = booking?.paymentStatus === "SUCCESS";
        const isPlanActive = dashboard?.plan?.isActive === true;

        if (!isMounted) return;
        setPlans(dynamicPlans);
        setSelectedPlan(
          dynamicPlans.find((plan) => plan.planId === "oneYear") ||
            dynamicPlans[0] ||
            null,
        );
        setIsEnrolled(isPaid && isPlanActive);
      } catch (error) {
        console.error("Failed to load Career Support:", error);
        if (isMounted) {
          setLoadError(
            error.message || "Could not load Career Support. Please try again.",
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void loadCareerSupport();

    return () => {
      isMounted = false;
    };
  }, [reloadCount]);

  if (isEnrolled) {
    return <CareerSupportDashboard />;
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
        Loading Career Support plans...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="mx-auto my-12 max-w-xl rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm text-red-700">{loadError}</p>
        <button
          type="button"
          onClick={() => setReloadCount((count) => count + 1)}
          className="mt-4 rounded-lg bg-[#012C95] px-4 py-2 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="mx-auto my-12 max-w-xl rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
        Career Support plans are currently unavailable. Please check back later.
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-[#F8FAFD]">

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 space-y-5 overflow-x-hidden bg-[#F8FAFD] p-4 sm:p-6">

          <MentorshipSpotlight />


          <CareerSupportPlanCards
            plans={plans}
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />


          <CareerSupportDetails selectedPlan={selectedPlan} />


          {selectedPlan && (
            <CareerSupportEnrollBanner
              selectedPlan={selectedPlan}
              onEnrollSuccess={() => setReloadCount((count) => count + 1)}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default CareerGuidance;