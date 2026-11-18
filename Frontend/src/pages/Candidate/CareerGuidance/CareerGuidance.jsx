import React, { useState, useEffect } from "react";
import MentorshipSpotlight from "./Components/MentorshipSpotlight";
import CareerSupportPlanCards, {
  CAREER_SUPPORT_PLANS,
} from "./Components/CareerSupportPlanCards";
import CareerSupportDetails from "./Components/CareerSupportDetails";
import CareerSupportEnrollBanner from "./Components/CareerSupportEnrollBanner";
import CareerSupportDashboard from "./CareerSupportDashboard";
import { getCareerGuidancePlans, getMyBooking } from "../../../services/candidate/careerGuidanceApi";

const CareerGuidance = () => {
  const [isEnrolled, setIsEnrolled] = useState(() => {
    return localStorage.getItem("careerSupportEnrolled") === "true";
  });

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const candidateId = user?.id;

  const [plansList, setPlansList] = useState(CAREER_SUPPORT_PLANS);
  // Default to 1 Year Plan (index 3) as shown in target designs
  const [selectedPlan, setSelectedPlan] = useState(CAREER_SUPPORT_PLANS[3]);

  // Check backend if student already has a booking/plan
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
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  if (isEnrolled) {
    return <CareerSupportDashboard />;
  }

  useEffect(() => {
    let isMounted = true;
    getCareerGuidancePlans()
      .then((res) => {
        if (!isMounted) return;
        const apiPlans = res?.data?.data || res?.data || [];
        if (Array.isArray(apiPlans) && apiPlans.length > 0) {
          const merged = CAREER_SUPPORT_PLANS.map((clientPlan) => {
            const match = apiPlans.find(
              (p) =>
                p.planName?.toLowerCase().includes(clientPlan.id.split("-")[0]) ||
                String(p.price) === String(clientPlan.price.replace(/[^\d]/g, ""))
            );
            return match
              ? {
                  ...clientPlan,
                  planId: match._id,
                  _id: match._id,
                  price: `₹${match.price}`,
                }
              : clientPlan;
          });
          setPlansList(merged);
          setSelectedPlan(merged[3] || merged[0]);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch career guidance plans:", err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-[#F8FAFD]">
      {/* ================= MAIN CONTENT AREA ================= */}
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 space-y-5 overflow-x-hidden bg-[#F8FAFD] p-4 sm:p-6">
          {/* TOP HERO BANNER CAROUSEL */}
          <MentorshipSpotlight />

          {/* 4 PLAN CARDS */}
          <CareerSupportPlanCards
            plans={plansList}
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />

          {/* DETAILS & COMPARISON */}
          <CareerSupportDetails selectedPlan={selectedPlan} />

          {/* ENROLL NOW BANNER & DISCLAIMER */}
          <CareerSupportEnrollBanner
            candidateId={candidateId}
            selectedPlan={selectedPlan}
          />
        </main>
      </div>
    </div>
  );
};

export default CareerGuidance;