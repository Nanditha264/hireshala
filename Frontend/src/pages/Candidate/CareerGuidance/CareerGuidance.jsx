import MentorshipSpotlight from "./Components/MentorshipSpotlight";
import ConsultationForm from "./Components/ConsultationForm";
import BookingWorkflow from "./Components/BookingWorkflow";
import { tokenStorage } from "../../../utils/helper/tokenStorage";
const CareerGuidance = () => {
const user = JSON.parse(localStorage.getItem("user"));
  const candidateId = user?.id;
  return (
    <div className="flex min-h-screen w-full bg-[#F8FAFD]">

      {/* ================= RIGHT AREA ================= */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* HEADER */}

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

          {/* FORM + WORKFLOW */}
          <div
            className="
              mt-4
              grid
              grid-cols-1
              gap-4
              xl:grid-cols-[minmax(0,1.85fr)_minmax(300px,1fr)]
            "
          >
            <ConsultationForm candidateId={candidateId} />

            <BookingWorkflow />
          </div>

        </main>
      </div>

    </div>
  );
};

export default CareerGuidance;