import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, X, Loader2 } from "lucide-react";
import OtpInputGroup from "../components/OtpInputGroup";
import { useOtp } from "../hooks/useOtp";

const CANDIDATE_EMAIL_VERIFICATION_ROUTE = "/student-email-verification";
// Only these domain endings are accepted. Any provider is fine
// (gmail, yahoo, a company domain) as long as it ends in one of these.
// A Set rather than an array — .has() is a direct lookup instead of a scan.
const ALLOWED_TLDS = new Set(["com", "in"]);

// Split into labels that can't contain dots, so the engine has only one way
// to match any given input. The old [^\s@]+\.[^\s@]+ let both halves absorb
// dots, which made failing inputs backtrack heavily.
const EMAIL_RE = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/;

const inputClass =
  "w-full h-[46px] rounded-xl border border-slate-200 bg-slate-50 px-[31px] text-[15px] font-semibold leading-6 text-slate-700 placeholder-slate-400 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400";
const labelClass = "mb-[7px] block text-[15px] font-semibold leading-6 text-[#434655]";

const UpdateEmailModal = ({ onClose, onSendOtp, onVerifyOtp, onSubmit, currentUserEmail }) => {
  const navigate = useNavigate();

  const currentEmail = currentUserEmail || "";
  const [newEmail, setNewEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    otp,
    setOtp,
    inputRefs,
    resendCountdown: cooldown,
    setResendCountdown,
    handleChange,
    handleKeyDown,
    handlePaste,
    formatTime,
    isComplete: otpComplete,
  } = useOtp({
    length: 6,
    initialExpiry: 0,
    initialResend: 0,
  });

  useEffect(() => {
    if (!showToast) return;
    const t = setTimeout(() => setShowToast(false), 1000);
    return () => clearTimeout(t);
  }, [showToast]);

  const normalizedNewEmail = newEmail.trim();
  const newEmailTld = normalizedNewEmail.split("@")[1]?.toLowerCase().split(".").pop();
  const isNewEmailValid =
    EMAIL_RE.test(normalizedNewEmail) && ALLOWED_TLDS.has(newEmailTld);
  let sendOtpButtonText = otpSent ? "Resend OTP" : "Send OTP";
  if (cooldown > 0) {
    sendOtpButtonText = `Resend OTP in ${formatTime(cooldown)}`;
  }

  const handleSendOtp = async () => {
    setError("");

    if (!currentEmail) {
      setError("Please enter your current e-mail id.");
      return;
    }

    if (cooldown > 0) {
      return;
    }

    setIsSendingOtp(true);
    try {
      await onSendOtp?.(currentEmail);

      setOtp(new Array(6).fill(""));
      setOtpSent(true);
      setResendCountdown(60);
      setShowToast(true);
    } catch (err) {
      console.error("onSendOtp failed:", err);

      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Failed to send OTP."
      );
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError("");
    const otpValue = otp.join("");

    if (otpValue.length < 6) {
      setError("Please enter the complete OTP.");
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const verified = await onVerifyOtp?.({
        email: currentEmail,
        otp: otpValue,
      });

      if (verified) {
        setOtpVerified(true);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "OTP verification failed."
      );
    } finally {
      setIsVerifyingOtp(false);
    }
  };
  const handleCancel = () => {
    void onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!otpVerified) {
      setError("Please verify your current e-mail id first.");
      return;
    }
    if (!normalizedNewEmail) {
      setError("Please enter your new e-mail id.");
      return;
    }
    if (!EMAIL_RE.test(normalizedNewEmail)) {
      setError("Please enter a valid e-mail id.");
      return;
    }

    // Everything after the last dot — "com" in mail.yahoo.com, "in" in company.in
    if (!ALLOWED_TLDS.has(newEmailTld)) {
      setError("E-mail must end in .com or .in");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit?.({ currentEmail, newEmail: normalizedNewEmail });

      void navigate(CANDIDATE_EMAIL_VERIFICATION_ROUTE, {
        state: { email: normalizedNewEmail },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to update email."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        className="relative flex flex-col bg-white p-[30px] shadow-xl"
        style={{ width: 683, minHeight: 480, maxWidth: "100%", borderRadius: 15 }}
      >
        {showToast && (
          <div
            className="absolute z-20 rounded-[14px] shadow-lg"
            style={{
              top: 204,
              left: 118,
              width: 430,
              maxWidth: "70%",
              background: "#E3E6FB",
              padding: "20px 22px",
            }}
          >
            <button
              type="button"
              onClick={() => setShowToast(false)}
              aria-label="Close"
              className="absolute right-4 top-4 text-slate-500 hover:text-slate-700"
            >
              <X className="h-[18px] w-[18px]" />
            </button>
            <p className="pr-6 text-[15px] font-medium leading-[22px] text-[#101828]">
              We've sent a 6-digit verification code to {currentEmail || "your e-mail id"}
            </p>
          </div>
        )}

        <div className="mb-6 flex items-start justify-between">
          <div className="flex items-center gap-[15px]">
            <div className="flex h-6 w-6 items-center justify-center">
              <ShieldCheck style={{ width: 24, height: 24 }} strokeWidth={2} color="rgba(0,29,84,1)" />
            </div>
            <h2 className="text-[20px] font-bold leading-6 text-[#001D54]">UPDATE E-MAIL ID</h2>
          </div>
          <button type="button" onClick={handleCancel} aria-label="Close" className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between">
          <div className="space-y-5">
            <div>
              <label htmlFor="currentEmail" className={labelClass}>CURRENT E-MAIL ID</label>
              <div className="flex items-center gap-[15px]">
                <input
                  id="currentEmail"
                  type="email"
                  value={currentEmail}
                  readOnly
                  placeholder="Enter your current e-mail id"
                  className={inputClass}
                />
      <button
        type="button"
        onClick={handleSendOtp}
        disabled={cooldown > 0 || isSendingOtp}
        style={{
          minWidth: 129,
          height: 46,
          borderRadius: 10,
          background:
            cooldown > 0 || isSendingOtp
              ? "#CBD5E1"
              : "linear-gradient(180deg, #003996 0%, #005DF6 100%)",
        }}
        className={`shrink-0 px-3 text-[14px] font-semibold text-white flex items-center justify-center gap-1.5 transition ${
          cooldown > 0 || isSendingOtp
            ? "cursor-not-allowed opacity-75"
            : "cursor-pointer"
        }`}
      >
        {isSendingOtp ? (
          <>
            <Loader2 size={16} className="animate-spin text-white shrink-0" />
            <span>Sending...</span>
          </>
        ) : (
          <span>{sendOtpButtonText}</span>
        )}
      </button>
              </div>
            </div>

            {/* The OTP is six separate inputs, so a single htmlFor can't cover it.
                fieldset + legend is the native way to label a set of controls.
                border-0 p-0 m-0 strips the browser's default fieldset chrome. */}
            <fieldset className="border-0 p-0 m-0">
              <legend className={labelClass}>ENTER OTP</legend>
              <div
                style={{
                  width: 624,
                  height: 44,
                  maxWidth: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 151,
                }}
              >
                <OtpInputGroup
                  otp={otp}
                  inputRefs={inputRefs}
                  disabled={!otpSent}
                  handleChange={handleChange}
                  handleKeyDown={handleKeyDown}
                  handlePaste={handlePaste}
                  containerClassName="flex gap-3"
                  inputClassName="w-[44px] h-[44px] rounded-[8px] border border-black text-center text-lg font-semibold outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                />

                <div className="relative shrink-0" style={{ height: 44 }}>
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    disabled={!otpSent || !otpComplete || otpVerified || isVerifyingOtp}
                    style={{
                      minWidth: 160,
                      height: 44,
                      borderRadius: 10,
                      background: "linear-gradient(180deg, #003996 0%, #005DF6 100%)",
                    }}
                    className="text-[14px] font-semibold text-white px-3 flex items-center justify-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer transition"
                  >
                    {isVerifyingOtp ? (
                      <>
                        <Loader2 size={16} className="animate-spin text-white shrink-0" />
                        <span>Verifying...</span>
                      </>
                    ) : otpVerified ? (
                      "Verified ✓"
                    ) : (
                      "Verify E-mail Id"
                    )}
                  </button>
                </div>
              </div>
            </fieldset>

            <div>
              <label htmlFor="newEmail" className={labelClass}>NEW E-MAIL ID</label>
              <input
                id="newEmail"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                disabled={!otpVerified}
                placeholder="Enter your new e-mail id"
                className={inputClass}
              />
            </div>

            {error && <p className="text-sm font-medium text-red-600">{error}</p>}
          </div>

          <div className="flex justify-end gap-[15px] pt-6">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleCancel}
              style={{ width: 150, height: 44, borderRadius: 10 }}
              className="border border-[#001D54] bg-white text-[13px] font-semibold text-[#001D54] cursor-pointer disabled:opacity-50"
            >
              CANCEL
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !otpVerified || !isNewEmailValid}
              style={{
                minWidth: 180,
                height: 44,
                borderRadius: 10,
                background: "linear-gradient(180deg, #003996 0%, #005DF6 100%)",
              }}
              className="text-[13px] font-semibold text-white px-4 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin text-white shrink-0" />
                  <span>UPDATING...</span>
                </>
              ) : (
                <span>UPDATE E-MAIL ID</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const UpdateEmail = (props) =>
  props.isOpen ? <UpdateEmailModal {...props} /> : null;

export default UpdateEmail;