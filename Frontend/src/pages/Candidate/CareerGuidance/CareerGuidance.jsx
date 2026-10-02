import MentorshipSpotlight from "./Components/MentorshipSpotlight";
import CareerSupportDetails from "./Components/CareerSupportDetails";
import CareerSupportEnrollBanner from "./Components/CareerSupportEnrollBanner";

const CareerGuidance = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const candidateId = user?.id;

  return (
    <div className="flex min-h-screen w-full bg-[#F8FAFD]">
      {/* ================= RIGHT AREA ================= */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* ================= PAGE CONTENT ================= */}
        <main className="flex-1 overflow-x-hidden bg-[#F8FAFD] p-4">
          {/* HERO */}
          <MentorshipSpotlight
            variant="skill"
            badge="Skill Assessment"
            title="Choose Your Perfect"
            highlightedTitle="Career Path"
            description="Explore different domains and find the one that matches your skills and passion. Our mentors guide you through every milestone."
            price="₹199"
          />

          {/* DETAILS & COMPARISON */}
          <div className="mt-4">
            <CareerSupportDetails />
          </div>

          {/* ENROLL NOW BANNER & DISCLAIMER */}
          <CareerSupportEnrollBanner candidateId={candidateId} />
        </main>
      </div>
    </div>
  );
};

export default CareerGuidance;