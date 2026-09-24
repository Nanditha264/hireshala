import {
    Clock3,
    Check,
    Info,
    Copy,
  } from "lucide-react";
  import { useEffect, useState } from "react";
  import { useLocation } from "react-router-dom";
  
  import PostLoginHeader from "../Dashboard/component/PostLoginHeader";
  import PostLoginSidebar from "../Dashboard/component/PostLoginSidebar";
  import { getBookingTimeline } from "../../../services/candidate/careerGuidanceApi";
  const BookingTimeline = () => {
    const { state } = useLocation();
  const consultationId = state?.consultationId;
  const [bookingData, setBookingData] = useState(null);
const [loading, setLoading] = useState(true);
    // timestamp sent from ConsultationForm; falls back to now on a direct visit

const bookedAt = bookingData?.bookedOn
  ? new Date(bookingData.bookedOn)
  : state?.bookedAt
  ? new Date(state.bookedAt)
  : new Date();


    useEffect(() => {
  const fetchBookingTimeline = async () => {
    if (!consultationId) {
      console.error("No consultation ID provided");
      setLoading(false);
      return;
    }

    console.log("Fetching timeline for:", consultationId);

    const response = await getBookingTimeline(consultationId);

    console.log("Booking Timeline Response:", response);

    if (response.success) {
      setBookingData(response.data?.data);
    } else {
      console.error("Failed to fetch booking timeline:", response);
    }

    setLoading(false);
  };

  fetchBookingTimeline();
}, [consultationId]);


const timeline = bookingData?.timeline || [];

const step1 = timeline[0];
const step2 = timeline[1];
const step3 = timeline[2];



  
    const bookedDate = bookedAt.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  
    const bookedTime = bookedAt.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  
 const copyOrderId = () => {
  if (bookingData?.orderId) {
    navigator.clipboard.writeText(bookingData.orderId);
  }
};
  
    return (
      <div className="flex min-h-screen bg-white">
  
        {/* ================= SIDEBAR ================= */}
        <PostLoginSidebar />
  
        {/* ================= RIGHT SIDE ================= */}
        <div className="flex min-w-0 flex-1 flex-col">
  
          <PostLoginHeader title="Career Guidance" />
  
          {/* ================= PAGE CONTENT ================= */}
          <main className="flex-1 px-6 py-12 lg:px-20">
  
            <div className="mx-auto max-w-[900px]">
  
              {/* ==========================================
                  ORDER CARD
              ========================================== */}
  
              <div
                className="
                  flex
                  items-center
                  justify-between
                  rounded-lg
                  bg-gradient-to-r
                  from-[#07389B]
                  to-[#2867ED]
                  px-7
                  py-8
                  text-white
                  shadow-sm
                "
              >
                {/* LEFT */}
  
                <div>
                  <p className="text-xs font-semibold tracking-[2px]">
                    ORDER ID
                  </p>
  
                  <div className="mt-3 flex items-center gap-3">
                    <h2 className="text-xl font-semibold tracking-wider">
                      {bookingData?.orderId || "Loading..."}
                    </h2>
  
                    <button
                      type="button"
                      onClick={copyOrderId}
                      className="transition hover:opacity-70"
                    >
                      <Copy size={17} />
                    </button>
                  </div>
                </div>
  
                {/* RIGHT */}
  
                <div className="text-right">
                  <p className="text-sm">
                    Booked on {bookedDate}
                  </p>
  
                  <p className="mt-1 text-sm font-semibold">
                    Resume Review & Strategy
                  </p>
                </div>
  
              </div>
  
              {/* ==========================================
                  TIMELINE CARD
              ========================================== */}
  
              <div
                className="
                  mt-7
                  rounded-lg
                  border
                  border-[#D5DAE3]
                  bg-white
                  px-8
                  py-7
                "
              >
  
                {/* TITLE */}
  
                <div className="flex items-center gap-2">
                  <Clock3
                    size={20}
                    className="text-[#002968]"
                  />
  
                  <h2 className="text-xl font-bold text-[#08285E]">
                    BOOKING TIMELINE
                  </h2>
                </div>
  
  
                {/* ==========================================
                    TIMELINE
                ========================================== */}
  
                <div className="mt-8 ml-3">
  
  
                  {/* ================= STEP 1 ================= */}
  
                  <div className="relative flex gap-6 pb-10">
  
                    {/* vertical line */}
  
                    <div
                      className="
                        absolute
                        left-[13px]
                        top-7
                        h-[65px]
                        w-[2px]
                        bg-[#12B981]
                      "
                    />
  
                    {/* circle */}
  
                    <div
                      className="
                        relative
                        z-10
                        flex
                        h-7
                        w-7
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#10B981]
                        text-white
                      "
                    >
                      <Check size={17} strokeWidth={3} />
                    </div>
  
                    {/* content */}
  
                    <div>
                      <h3 className="text-sm font-semibold text-[#08285E]">
Step 1: {step1?.title}                      </h3>
  
                      <p className="mt-1 text-xs font-medium text-[#10B981]">
                       {step1?.status === "COMPLETED" && (
  <>
    Completed on{" "}
    {step1.completedOn
      ? new Date(step1.completedOn).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : ""}
    {" • "}
    {step1.completedOn
      ? new Date(step1.completedOn).toLocaleTimeString("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      : ""}
  </>
)}
                      </p>
  
                      <p className="mt-2 max-w-[500px] text-sm leading-5 text-[#7A8496]">
                        {step1?.description}
                      </p>
                    </div>
  
                  </div>
  
  
                  {/* ================= STEP 2 ================= */}
  
                  <div className="relative flex gap-6 pb-10">
  
                    {/* vertical line */}
  
                    <div
                      className="
                        absolute
                        left-[13px]
                        top-7
                        h-[105px]
                        w-[2px]
                        bg-[#D8DEE8]
                      "
                    />
  
                    {/* active circle */}
  
                    <div
                      className="
                        relative
                        z-10
                        flex
                        h-7
                        w-7
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border-[4px]
                        border-[#A9CAFF]
                        bg-[#3988FF]
                      "
                    >
                      <div className="h-2 w-2 rounded-full bg-white" />
                    </div>
  
                    {/* content */}
  
                    <div className="w-full">
  
                      <h3 className="text-sm font-semibold text-[#08285E]">
Step 2: {step2?.title}                      </h3>
  
                      <p className="mt-1 text-xs font-semibold tracking-wide text-[#3988FF]">
{step2?.status === "IN_PROGRESS"
  ? "IN PROGRESS"
  : step2?.status}                      </p>
  
  
                      {/* Info box */}
  
                      <div
                        className="
                          mt-4
                          flex
                          items-start
                          gap-3
                          border-l-[3px]
                          border-[#3988FF]
                          bg-[#EDF4FF]
                          px-4
                          py-4
                        "
                      >
                        <Info
                          size={19}
                          className="mt-[1px] shrink-0 text-[#3988FF]"
                        />
  
                        <p className="text-xs leading-5 text-[#2457B9]">
                          {step2?.description}
                        </p>
                      </div>
  
                    </div>
  
                  </div>
  
  
                  {/* ================= STEP 3 ================= */}
  
                  <div className="flex gap-6">
  
                    {/* circle */}
  
                    <div
                      className="
                        flex
                        h-7
                        w-7
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#D9DDE3]
                        text-xs
                        font-semibold
                        text-white
                      "
                    >
                      3
                    </div>
  
                    {/* content */}
  
                    <div>
  
                      <h3 className="text-sm font-semibold text-[#9AA2B1]">
                       Step 3: {step3?.title}
                      </h3>
  
                      <p className="mt-1 text-xs text-[#A4ACB9]">
{step3?.status}                      </p>
  
                      <p className="mt-2 max-w-[500px] text-sm leading-5 text-[#A4ACB9]">
                       {step3?.description}
                      </p>
  
                    </div>
  
                  </div>
  
                </div>
  
              </div>
  
            </div>
  
          </main>
  
        </div>
  
      </div>
    );
  };
  
  export default BookingTimeline;