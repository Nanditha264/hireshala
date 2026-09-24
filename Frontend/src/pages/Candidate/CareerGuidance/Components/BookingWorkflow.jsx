import { CalendarCheck, Check } from "lucide-react";

/* ========= DATE HELPERS ========= */

const formatDate = (value) => {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (value) => {
  if (!value) return "";
  return new Date(value).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const BookingWorkflow = ({ bookedAt }) => {
  const steps = [
    {
      number: "01",
      status: "COMPLETED",
      title: "Submit Request",
      description: "Share your goals and academic background with us",
      state: "completed",
      timestamp: bookedAt,
    },
    {
      number: "02",
      status: "ACTIVE",
      title: "Expert Review",
      description:
        "We match your needs with the perfect industry mentor, and call you back within 7 days.",
      state: "active",
    },
    {
      number: "03",
      status: "UPCOMING",
      title: "Connect & Learn",
      description: "Get a callback and start your personalized session.",
      state: "upcoming",
    },
  ];

  return (
    <div className="h-full rounded-2xl border border-[#C7D0E0] bg-white p-6">

      {/* ================= HEADER ================= */}

      <div className="flex items-start gap-4">

        <div
          className="
            flex h-11 w-11
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-[#E8EDFF]
            text-[#0048B5]
          "
        >
          <CalendarCheck size={22} strokeWidth={2} />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[#172033]">
            Booking Workflow
          </h2>

          <p className="mt-1 text-sm text-[#667085]">
            Your journey to expert guidance
          </p>
        </div>
      </div>

      {/* ================= TIMELINE ================= */}

      <div className="mt-10">
        {steps.map((step, index) => {
          const completed = step.state === "completed";
          const active = step.state === "active";
          const last = index === steps.length - 1;

          return (
            <div
              key={step.number}
              className="relative flex gap-5 pb-10"
            >

              {/* ================= CIRCLE SIDE ================= */}

              <div className="relative flex shrink-0 flex-col items-center">

                {/* Circle */}
                <div
                  className={`
                    relative z-10
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full
                    text-sm

                    ${
                      completed
                        ? "bg-[#00469F] text-white ring-2 ring-[#DCE8FF]"
                        : active
                        ? "border-2 border-[#00469F] bg-white text-[#00469F]"
                        : "border-2 border-[#C7CDD8] bg-[#F5F6FA] text-[#8991A2]"
                    }
                  `}
                >
                  {completed ? (
                    <Check size={20} strokeWidth={3} />
                  ) : (
                    step.number
                  )}
                </div>

                {/* Vertical line */}
                {!last && (
                  <div
                    className={`
                      absolute
                      top-10
                      h-[calc(100%-40px)]
                      w-[2px]

                      ${
                        completed
                          ? "bg-[#00469F]"
                          : "bg-[#E1E5ED]"
                      }
                    `}
                  />
                )}
              </div>

              {/* ================= TEXT ================= */}

              <div className="pt-[1px]">

                <p
                  className={`
                    text-xs
                    font-bold
                    tracking-[0.1em]

                    ${
                      completed || active
                        ? "text-[#003C8F]"
                        : "text-[#7C8495]"
                    }
                  `}
                >
                  {step.status}
                </p>

                <h3
                  className={`
                    mt-1
                    text-base
                    font-medium

                    ${
                      step.state === "upcoming"
                        ? "text-[#667085]"
                        : "text-[#172033]"
                    }
                  `}
                >
                  {step.title}
                </h3>

                {step.timestamp && (
                  <p className="mt-1 text-sm font-medium text-[#16A34A]">
                    Completed on {formatDate(step.timestamp)} •{" "}
                    {formatTime(step.timestamp)}
                  </p>
                )}

                <p
                  className={`
                    mt-1
                    max-w-[250px]
                    text-sm
                    leading-6

                    ${
                      step.state === "upcoming"
                        ? "text-[#7C8495]"
                        : "text-[#667085]"
                    }
                  `}
                >
                  {step.description}
                </p>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BookingWorkflow;