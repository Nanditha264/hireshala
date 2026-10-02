import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  X,
  Check,
  Loader2,
} from "lucide-react";
import { submitNeedHelp } from "../../../../services/candidate/candidate-needhelp";
import toast from "react-hot-toast";
import { candidateProfile, getCandidateEmail } from "../../../../services/candidate/candidateServices";

const EMPTY = { name: "", email: "", message: "" };

const NAME_RE = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
const EMAIL_RE =
  /^(?!.*\.\.)[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

const ALLOWED_TLDS = ["com", "in"];

const fields = {
  name: {
    label: "Your Name",
    placeholder: "Ayush Yadav",
    max: 50,
    validate: (v) => {
      if (!v.trim()) return "Name is required";
      if (v.length < 2) return "Name must be at least 2 characters";
      if (!NAME_RE.test(v.trim()))
        return "Only letters and spaces are allowed";
      return "";
    },
    sanitize: (v) =>
      v.replace(/[^A-Za-z ]/g, "").replace(/ {2,}/g, " ").slice(0, 50),
  },

  email: {
    label: "Your Email",
    placeholder: "ayush004yadav@gmail.com",
    max: 100,
    validate: (v) => {
      if (!v.trim()) return "Email is required";
      if (v.length < 5) return "Email must be at least 5 characters";
      if (!EMAIL_RE.test(v))
        return "Enter a valid email address";

      // Everything after the last dot — "com" in mail.yahoo.com, "in" in company.in
      const tld = v.trim().split("@")[1]?.toLowerCase().split(".").pop();
      if (!ALLOWED_TLDS.includes(tld)) return "Email must end in .com or .in";

      return "";
    },
    sanitize: (v) => v.replace(/\s/g, "").slice(0, 100),
  },

  message: {
    label: "Description Message",
    placeholder: "State your inquiry or support ticket details...",
    max: 200,
    textarea: true,
    validate: (v) => {
      if (!v.trim()) return "Description message is required";
      if (v.trim().length < 10)
        return "Message must be at least 10 characters";
      return "";
    },
    sanitize: (v) => v.slice(0, 200),
  },
};

const channels = [
  [
    Mail,
    "text-[#0B63F6]",
    "bg-[#EEF4FF]",
    "Email Support",
    ["support@hireshala.com"],
  ],
  [
    Phone,
    "text-[#16A34A]",
    "bg-[#E9FBF0]",
    "Contact Number",
    [
      "Primary Support: +91 11-4099-3101",
      "Academics Helpline: +91 11-4099-3102",
      "Employer Number: +91 11-4099-3104",
      "Available Mon- Sat, 9 AM - 7PM",
    ],
  ],
  [
    MapPin,
    "text-[#EA9A0B]",
    "bg-[#FEF6E7]",
    "Corporate Head Quarters",
    ["DB City Corporate Park , Arera Hills ,", "MP - 462011"],
  ],
];

const CONFETTI = [
  "left-[40px] top-[6px] w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-[#22C55E]",
  "left-[14px] top-[40px] w-[10px] h-[10px] rotate-45 bg-[#3B82F6]",
  "left-[2px] top-[60px] w-[7px] h-[7px] rounded-full bg-[#F59E0B]",
  "left-[24px] top-[78px] w-0 h-0 border-l-[5px] border-r-[5px] border-b-[9px] border-l-transparent border-r-transparent border-b-[#EF4444]",
  "right-[34px] top-[4px] w-[8px] h-[8px] rotate-45 bg-[#22C55E]",
  "right-[12px] top-[56px] w-[7px] h-[7px] rounded-full bg-[#F59E0B]",
  "right-[0px] top-[74px] w-[12px] h-[8px] rotate-[35deg] bg-[#8B5CF6] rounded-[2px]",
];

// Darker border on phones so the boxes read clearly at small size.
const INPUT =
  "w-full mt-1 md:mt-1.5 rounded-[10px] border border-[#6B7590] md:border-[#E2E8F0] bg-[#F7F9FE] px-3 md:px-4 text-[11px] md:text-[15px] text-[#31373F] placeholder:text-[#94A3B8] outline-none focus:border-[#012C95] transition";

const BUTTON =
  "bg-gradient-to-b from-[#003996] to-[#005DF6] text-white";

const ticketId = () => {
  const [n] = crypto.getRandomValues(new Uint32Array(1));
  return `#TK-${10000 + (n % 90000)}`;
};

const submittedAt = () => {
  const date = new Date();

  return `${date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })} • ${date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
};

const Backdrop = ({ onClose, className }) => (
  <button
    type="button"
    onClick={onClose}
    aria-label="Close dialog"
    className={`${className} w-full h-full`}
  />
);

export default function ContactSupport({ isOpen, onClose }) {
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState("9999999989");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await candidateProfile(); //this one for the full name = first name + last name 
        const res_for_email = await getCandidateEmail() //this one is fot getting the email

        const data = res?.data?.data;
        const data_for_email = res_for_email?.data?.data

        if (data) {
          const fullName = `${data.firstName || ""} ${data.lastName || ""}`.trim();
          const email = data_for_email.email || "";

          setForm((prev) => ({
            ...prev,
            name: fullName || prev.name,
            email: email || prev.email,
          }));

          const phone = data.personal?.whatsappNumber || data.personal?.contactNumber;
          if (phone) {
            setWhatsappNumber(phone);
          }
        }
      } catch (error) {
        console.error("Failed to fetch profile", error);
      }
    };

    if (isOpen) {
      fetchProfile();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const close = () => {
    setForm(EMPTY);
    setErrors({});
    setTicket(null);
    setLoading(false);
    onClose();
  };



  const change = ({ target: { name, value } }) => {
    const field = fields[name];
    const clean = field.sanitize(value);

    setForm((prev) => ({
      ...prev,
      [name]: clean,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: field.validate(clean),
    }));
  };

  const submit = async () => {
    const newErrors = {};

    Object.entries(fields).forEach(([name, field]) => {
      const error = field.validate(form[name]);
      if (error) newErrors[name] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length) return;

    setLoading(true);

    try {
      const payload = {
        fullName: form.name,
        email: form.email,
        whatsappNumber: whatsappNumber,
        interest: form.message,
      };

      const response = await submitNeedHelp(payload);

      if (!response.success) {
        toast.error(response.message || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      toast.success(response.message || "Help request submitted successfully.");

      setTicket({
        id: ticketId(),
        at: submittedAt(),
      });

      setForm(EMPTY);
    } catch (error) {
      console.error("Help request failed:", error);
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const renderField = (name, extra = "") => {
    const field = fields[name];
    const Component = field.textarea ? "textarea" : "input";

    return (
      // pb reserves room for the error line — tighter on phones
      <div className={`relative pb-[13px] md:pb-[18px] ${extra}`}>
        <label className="block text-[11px] md:text-[15px] font-bold tracking-[0.02em] text-[#1F2937] uppercase whitespace-nowrap">
          {field.label}
        </label>

        <Component
          name={name}
          value={form[name]}
          onChange={change}
          placeholder={field.placeholder}
          maxLength={field.max}
          disabled={name === "name" || name === "email"}
          className={`${INPUT} ${field.textarea
            ? "h-[62px] md:h-[84px] py-2 md:py-3 resize-none"
            : "h-[34px] md:h-[48px]"
            } ${(name === "name" || name === "email") ? "opacity-70 bg-gray-100 cursor-not-allowed" : ""}`}
        />

        {errors[name] && (
          <p className="absolute bottom-0 left-0 text-[10px] md:text-[12px] leading-[12px] md:leading-[16px] text-red-500">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  const successRow = (label, value, last = false) => (
    <div
      className={`flex items-center justify-between gap-3 py-3 ${!last ? "border-b border-[#E2E8F0]" : ""
        }`}
    >
      <span className="text-[14px] text-[#475569] shrink-0">{label}</span>
      <span className="text-right min-w-0 truncate">{value}</span>
    </div>
  );

  return createPortal(
    <>
      <style>{`
        @keyframes dissolve {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      <Backdrop
        onClose={close}
        className="fixed inset-0 z-[100000] bg-black/40 backdrop-blur-md transition-all duration-300"
      />

      {/* Main Modal */}
      <div className="fixed inset-0 z-[100001] flex items-center justify-center p-3 md:p-4 pointer-events-none">
        {/* Everything is sized to fit one phone screen — the overflow rule
            stays only as a fallback for very short viewports. */}
        <div className="pointer-events-auto w-full max-w-[339px] md:max-w-[1139px] lg:min-h-[492px] max-h-[92vh] overflow-y-auto rounded-[12px] bg-[#EEF4F9] px-5 md:px-[39px] pt-5 md:pt-[24px] pb-4 md:pb-[42px] shadow-[0px_25px_50px_-12px_#00000040]">

          {/* Header */}
          <div className="flex items-start justify-between gap-2 md:gap-4 mt-1 md:mt-2">
            <div className="flex items-start gap-3 md:gap-[15px] min-w-0">
              <div className="min-w-0">
                <h3 className="text-[18px] md:text-[24px] font-semibold text-[#121C28]">
                  Contact Support
                </h3>

                {/* 10px so line 1 fits beside the X; the <br> is phone-only */}
                <p className="mt-1 md:mt-[6px] text-[10px] md:text-[14px] leading-[14px] md:leading-[22px] text-[#94A3B8]">
                  Reach out directly to the HireShala team for queries ,
                  <br className="md:hidden" />
                  platform feedback,or academic partnership concerns.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={close}
              className="flex h-[28px] w-[28px] md:h-[36px] md:w-[36px] shrink-0 items-center justify-center rounded-full text-[#8A94A6] hover:bg-white cursor-pointer transition-colors"
            >
              <X size={18} className="md:hidden" />
              <X size={24} className="hidden md:block" />
            </button>
          </div>

          {/* Content */}
          <div className="mt-3 md:mt-[35px] flex flex-col gap-3 lg:flex-row lg:gap-[37px]">

            {/* Support Details — darker border on phones */}
            <div className="w-full shrink-0 rounded-[9.39px] md:rounded-[15px] border-[0.63px] md:border border-[#000000A6] md:border-[#E6E3E3] bg-white px-4 py-3 md:px-6 md:py-6 lg:h-[335px] lg:w-[437px]">
              <div className="flex h-full flex-col justify-between gap-3 md:gap-5">
                {channels.map(
                  ([Icon, color, bg, title, lines]) => (
                    <div
                      key={title}
                      className="flex items-start gap-3 md:gap-4"
                    >
                      <span
                        className={`flex h-[32px] w-[32px] md:h-[48px] md:w-[48px] shrink-0 items-center justify-center rounded-[10px] md:rounded-[12px] ${bg}`}
                      >
                        <Icon size={17} className={`md:hidden ${color}`} />
                        <Icon size={22} className={`hidden md:block ${color}`} />
                      </span>

                      <div className="min-w-0">
                        <p className="text-[12px] md:text-[17px] font-bold text-[#121C28]">
                          {title}
                        </p>

                        {/* 10px + nowrap keeps every line intact with space to spare */}
                        {lines.map((line) => (
                          <p
                            key={line}
                            className="text-[10px] md:text-[15px] leading-[15px] md:leading-[24px] text-[#64748B] whitespace-nowrap md:whitespace-normal"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Form — darker border on phones */}
            <div className="flex w-full shrink-0 flex-col rounded-[9.39px] md:rounded-[15px] border-[0.63px] md:border border-[#000000A6] md:border-[#C6BFBF6E] bg-white px-4 py-3 md:px-6 md:py-5 lg:h-[335px] lg:w-[588px]">

              {/* Email takes the wider column — its placeholder is much longer */}
              <div className="grid grid-cols-[1fr_1.22fr] md:grid-cols-2 gap-x-3 md:gap-x-4">
                {renderField("name")}
                {renderField("email")}
              </div>

              {renderField("message", "mt-0 md:mt-3")}

              {/* pt-0 on phones lifts Submit closer to the textarea */}
              <div className="mt-auto flex justify-end pt-0 md:pt-3">
                <button
                  type="button"
                  onClick={submit}
                  disabled={loading}
                  className={`h-[34px] md:h-[40px] min-w-[105px] md:min-w-[160px] px-4 rounded-[8px] md:rounded-[10px] text-[12px] md:text-[15px] font-bold uppercase tracking-[0.03em] hover:opacity-90 flex items-center justify-center gap-2 cursor-pointer transition-all ${BUTTON} ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin text-white shrink-0" />}
                  <span>{loading ? "Submitting..." : "Submit"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {ticket && (
        <div className="fixed inset-0 z-[100002] flex items-center justify-center p-3 md:p-4">
          <Backdrop
            onClose={close}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          <div
            className="relative w-full max-w-[480px] max-h-[92vh] overflow-y-auto rounded-[20px] bg-white px-5 md:px-7 pt-6 pb-7 shadow-[0px_25px_50px_-12px_#00000040]"
            style={{ animation: "dissolve 300ms linear" }}
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 flex h-[30px] w-[30px] items-center justify-center rounded-full text-[#4B5563] hover:bg-[#F1F5F9]"
            >
              <X size={20} />
            </button>

            {/* Success Icon */}
            <div className="relative mx-auto h-[100px] w-[170px]">
              <span className="absolute left-1/2 top-1/2 h-[94px] w-[94px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCFCE7]" />

              <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#22C55E]">
                <Check
                  size={40}
                  strokeWidth={3.5}
                  className="text-white"
                />
              </span>

              {CONFETTI.map((c) => (
                <span key={c} className={`absolute ${c}`} />
              ))}
            </div>

            <h4 className="mt-4 text-center text-[19px] md:text-[22px] font-bold text-[#0F172A]">
              Enquiry Submitted Successfully
            </h4>

            <p className="mt-2 text-center text-[14px] leading-[22px] text-[#475569]">
              Thank you for contacting our support team. We have received your
              enquiry and will respond within 24–48 hours via your registered
              email.
            </p>

            <div className="mt-5 rounded-[12px] border border-[#E2E8F0] px-4">
              {successRow(
                "Ticket ID",
                <b>{ticket.id}</b>
              )}

              {successRow(
                "Submitted",
                <span>{ticket.at}</span>
              )}

              {successRow(
                "Status",
                <span className="rounded-[6px] bg-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold uppercase text-[#475569]">
                  Under Review
                </span>,
                true
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                close();
                navigate("/student/dashboard");
              }}
              className={`mx-auto mt-5 block h-[44px] md:h-[42px] w-full max-w-[280px] md:w-[198px] rounded-[8px] text-[16px] font-semibold ${BUTTON}`}
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </>,
    document.body
  );
}