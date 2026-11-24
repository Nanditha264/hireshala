import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { User, Briefcase, Building2, ArrowRight } from "lucide-react";
import useProgramPricing from "../../../../hooks/useProgramPricing";
import ProgramDisabledModal from "../../../../components/ProgramDisabledModal";
import { getMyBooking } from "../../../../services/candidate/careerGuidanceApi";
import apiClient from "../../../../utils/api";

export default function HireshalaServices() {
  const { internshipProgram, corporateLaunchpad } = useProgramPricing();

  const [isCareerSupportEnrolled, setIsCareerSupportEnrolled] = useState(() => {
    try {
      return localStorage.getItem("careerSupportEnrolled") === "true";
    } catch {
      return false;
    }
  });

  const [isInternshipEnrolled, setIsInternshipEnrolled] = useState(() => {
    try {
      return (
        localStorage.getItem("internshipProgramEnrolled") === "true" ||
        Boolean(localStorage.getItem("internshipEnrollment"))
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    let isMounted = true;
    if (typeof getMyBooking === "function") {
      getMyBooking()
        .then((res) => {
          if (!isMounted) return;
          const booking = res?.data?.data || res?.data;
          const isPaid =
            booking &&
            (booking.paymentStatus === "SUCCESS" ||
              booking.paymentStatus === "PAID" ||
              booking.paymentStatus === "COMPLETED" ||
              booking.isPaid === true);

          if (isPaid) {
            try {
              localStorage.setItem("careerSupportEnrolled", "true");
            } catch {
              // Ignore localStorage errors
            }
            setIsCareerSupportEnrolled(true);
          } else {
            try {
              localStorage.removeItem("careerSupportEnrolled");
              localStorage.removeItem("careerSupportPlan");
            } catch {
              // Ignore localStorage errors
            }
            setIsCareerSupportEnrolled(false);
          }
        })
        .catch(() => {});
    }

    apiClient
      .get("/premium/internship-program/payment/quote")
      .then((res) => {
        if (!isMounted) return;
        if (res?.data?.data?.alreadyPaid) {
          setIsInternshipEnrolled(true);
          try {
            localStorage.setItem("internshipProgramEnrolled", "true");
          } catch {
            // Ignore localStorage errors
          }
        } else if (res?.data?.data && res?.data?.data?.alreadyPaid === false) {
          setIsInternshipEnrolled(false);
          try {
            localStorage.removeItem("internshipProgramEnrolled");
            localStorage.removeItem("internshipEnrollment");
          } catch {
            // Ignore localStorage errors
          }
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const [disabledModal, setDisabledModal] = useState({
    isOpen: false,
    programName: "",
    message: "",
  });

  const internshipPrice =
    internshipProgram?.price != null
      ? `₹${Number(internshipProgram.price).toLocaleString("en-IN")} Program Service Charge`
      : "₹10,000 Program Service Charge";

  const launchpadPrice =
    corporateLaunchpad?.price != null
      ? `₹${Number(corporateLaunchpad.price).toLocaleString("en-IN")} · ${corporateLaunchpad.programDuration || 12} Months`
      : "₹1,20,000 · 12 Months";

  const storedPlan = (() => {
    try {
      return JSON.parse(localStorage.getItem("careerSupportPlan") || "null");
    } catch {
      return null;
    }
  })();

  const careerSupportPriceText = isCareerSupportEnrolled
    ? storedPlan?.price
      ? `${storedPlan.price} · Active Plan`
      : "Active Plan"
    : "Starting at just 349";

  const services = [
    {
      id: "career-support",
      key: "CAREER_SUPPORT",
      title: "Career Support",
      description:
        "Get personalized support to help you find the right job or internship and grow your career.",
      badge: isCareerSupportEnrolled ? "Enrolled" : "Not Enrolled",
      badgeColor: isCareerSupportEnrolled
        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-semibold"
        : "bg-[#F1F5F9] text-[#64748B]",
      priceText: careerSupportPriceText,
      buttonText: isCareerSupportEnrolled ? "Dashboard" : "Enroll Now",
      link: "/student/career-support",
      Icon: User,
      isAvailable: true,
    },
    {
      id: "internship-program",
      key: "INTERNSHIP_PROGRAM",
      title: internshipProgram?.name || "Internship Program",
      description: internshipProgram?.description || "Build practical experience with internship selection and support.",
      badge: isInternshipEnrolled ? "Enrolled" : "Not Enrolled",
      badgeColor: isInternshipEnrolled
        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-semibold"
        : "bg-[#F1F5F9] text-[#64748B]",
      priceText: isInternshipEnrolled ? "Active Enrollment" : internshipPrice,
      buttonText: isInternshipEnrolled ? "Dashboard" : "Explore",
      link: isInternshipEnrolled ? "/student/go-premium/internship-program/enrolled" : "/student/go-premium/internship-program",
      Icon: Briefcase,
      isAvailable: internshipProgram ? internshipProgram.isActive !== false : true,
      disabledDescription:
        internshipProgram?.disabledDescription ||
        "Internship program applications are currently closed. New batches will open soon.",
    },
    {
      id: "corporate-launchpad",
      key: "CAREER_LAUNCHPAD",
      title: corporateLaunchpad?.name || "Corporate Launchpad",
      description:
        corporateLaunchpad?.description ||
        "12-month program for practical skills, projects and corporate exposure.",
      badge: "Not Enrolled",
      priceText: launchpadPrice,
      buttonText: "Explore",
      link: "/student/go-premium/corporate-launchpad",
      Icon: Building2,
      isAvailable: corporateLaunchpad ? corporateLaunchpad.isActive !== false : true,
      disabledDescription:
        corporateLaunchpad?.disabledDescription ||
        "Corporate Launchpad registrations are currently paused for this cohort.",
    },
  ];

  const handleActionClick = (e, service) => {
    if (!service.isAvailable) {
      e.preventDefault();
      setDisabledModal({
        isOpen: true,
        programName: service.title,
        message: service.disabledDescription,
      });
      
    }
  };

  return (
    <section className="w-full">
      {/* ======================================================
          SECTION HEADER
      ====================================================== */}
      <div className="mb-4 sm:mb-5">
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0052CC]">
          Hireshala PROGRAMS
        </span>
        <h2 className="font-hanken text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
          Hireshala Services
        </h2>
        <p className="font-hanken text-xs leading-relaxed text-[#64748B] sm:text-sm">
          Track your enrollment and service status
        </p>
      </div>

      {/* ======================================================
          SERVICES 3-CARD GRID
      ====================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {services.map((service) => {
          const { Icon } = service;

          return (
            <div
              key={service.id}
              className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
            >
              {/* Card Top: Icon & Enrollment Badge */}
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#EEF4FF] text-[#0052CC] flex items-center justify-center shrink-0 border border-[#DCE8FE]">
                    <Icon className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[9px] font-medium transition-colors ${
                      service.badgeColor || "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {service.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-bold block truncate text-sm font-semibold tracking-wide text-slate-800 mt-4 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-[11px] leading-tight text-slate-500 font-normal mt-1.5 leading-relaxed min-h-[42px]">
                  {service.description}
                </p>
              </div>

              {/* Card Bottom: Price Text & Solid Blue Action Button with Arrow Icon */}
              <div className="border-t border-[#F1F5F9] pt-2 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium text-[#64748B] truncate">
                    {service.priceText}
                  </span>
                </div>

                <Link
                  to={service.link}
                  onClick={(e) => handleActionClick(e, service)}
                  className="h-8 px-4 rounded-lg text-[10px] font-semibold bg-[#0052CC] hover:bg-[#0047B3] text-white shadow-2xs hover:shadow-xs active:scale-98 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{service.isAvailable ? (service.buttonText || "Explore") : "Notice"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <ProgramDisabledModal
        isOpen={disabledModal.isOpen}
        onClose={() => setDisabledModal((prev) => ({ ...prev, isOpen: false }))}
        programName={disabledModal.programName}
        message={disabledModal.message}
      />
    </section>
  );
}
