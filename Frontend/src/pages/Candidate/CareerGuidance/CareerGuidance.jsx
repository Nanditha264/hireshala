import React, { useState, useMemo, useEffect } from "react";
import MentorshipSpotlight from "./Components/MentorshipSpotlight";
import CareerSupportPlanCards, {
  buildDynamicPlans,
  CAREER_SUPPORT_PLANS,
} from "./Components/CareerSupportPlanCards";
import CareerSupportDetails from "./Components/CareerSupportDetails";
import CareerSupportEnrollBanner from "./Components/CareerSupportEnrollBanner";
import CareerSupportDashboard from "./CareerSupportDashboard";
import { getMyBooking } from "../../../services/candidate/careerGuidanceApi";
import useProgramPricing from "../../../hooks/useProgramPricing";

const CareerGuidance = () => {
  const [isEnrolled, setIsEnrolled] = useState(() => {
    return localStorage.getItem("careerSupportEnrolled") === "true";
  });

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const candidateId = user?.id;
  const { careerSupport } = useProgramPricing();

  const plans = useMemo(() => buildDynamicPlans(careerSupport), [careerSupport]);

  // Default to 1 Year Plan (index 3) as shown in target designs
  const [selectedPlan, setSelectedPlan] = useState(CAREER_SUPPORT_PLANS[3]);

  // Check backend if student already has an active booking/plan
  useEffect(() => {
    let isMounted = true;
    getMyBooking()
      .then((res) => {
        if (!isMounted) return;
        const booking = res?.data?.data || res?.data;
        if (booking && (booking.paymentStatus === "SUCCESS" || booking.bookingStatus || booking._id)) {
          localStorage.setItem("careerSupportEnrolled", "true");
          setIsEnrolled(true);
        }
      })
      .catch(() => { });

    return () => {
      isMounted = false;
    };
  }, []);

  // Keep selectedPlan in sync with latest pricing configuration
  useEffect(() => {
    if (plans && plans.length > 0) {
      setSelectedPlan((prev) => {
        const matching = plans.find((p) => p.id === prev?.id);
        return matching || plans[3] || plans[0];
      });
    }
  }, [plans]);

  if (isEnrolled) {
    return <CareerSupportDashboard />;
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


          <CareerSupportEnrollBanner
            candidateId={candidateId}
            selectedPlan={selectedPlan}
            onEnrollSuccess={() => setIsEnrolled(true)}
          />
        </main>
      </div>
    </div>
  );
};

export default CareerGuidance;