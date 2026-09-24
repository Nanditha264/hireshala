import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

import RecruiterLeftHero from "../components/RecruiterLeftHero";
import { sendOtpHandler } from "../../../services/recuriter/recruiter-auth";
import { tokenStorage } from "../../../utils/helper/tokenStorage";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Building2,
  ShieldCheck,
} from "lucide-react";
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateName,
  validateCompany,
  setAuthMeta,
} from "../utils/authValidators";

const NAME_MAX = 50;
const COMPANY_MAX = 200;
const EMAIL_MAX = 100;
const PASSWORD_MAX = 50;

export default function RecruiterSignup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    setAuthMeta({
      title: "Recruiter Registration | HireShala",
      description:
        "Register your company on HireShala to hire top candidates and interns.",
    });
  }, []);

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    runValidation(field);
  };

  // `overrides` carries the value just typed, since state hasn't updated yet
  const runValidation = (fieldKey, overrides = {}) => {
    const fName = overrides.firstName ?? firstName;
    const lName = overrides.lastName ?? lastName;
    const org = overrides.company ?? company;
    const mail = overrides.email ?? email;
    const pass = overrides.password ?? password;
    const confirmPass = overrides.confirmPassword ?? confirmPassword;

    setErrors((prev) => {
      const updated = { ...prev };
      if (!fieldKey || fieldKey === "firstName")
        updated.firstName = validateName(fName, "First Name");
      if (!fieldKey || fieldKey === "lastName")
        updated.lastName = validateName(lName, "Last Name");
      if (!fieldKey || fieldKey === "company")
        updated.company = validateCompany(org, { maxLength: COMPANY_MAX });
      if (!fieldKey || fieldKey === "email")
        updated.email = validateEmail(mail, {
          isCorporate: true,
          maxLength: EMAIL_MAX,
        });
      if (!fieldKey || fieldKey === "password")
        updated.password = validatePassword(pass, {
          minLength: 8,
          maxLength: PASSWORD_MAX,
          strict: true,
        });
      if (!fieldKey || fieldKey === "confirmPassword")
        updated.confirmPassword = validateConfirmPassword(pass, confirmPass);
      return updated;
    });
  };

  // strips anything that isn't a letter, space, apostrophe or hyphen
  const cleanName = (val) =>
    val.replace(/[^a-zA-Z\s'-]/g, "").slice(0, NAME_MAX);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {
      firstName: validateName(firstName, "First Name"),
      lastName: validateName(lastName, "Last Name"),
      company: validateCompany(company, { maxLength: COMPANY_MAX }),
      email: validateEmail(email, { isCorporate: true, maxLength: EMAIL_MAX }),
      password: validatePassword(password, {
        minLength: 8,
        maxLength: PASSWORD_MAX,
        strict: true,
      }),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
    };

    setErrors(newErrors);
    setTouched({
      firstName: true,
      lastName: true,
      company: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    // Stop if there are validation errors
    if (Object.values(newErrors).some((err) => err !== "")) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Step 1: Send OTP before signup
      console.log("🚀 [RECRUITER SIGNUP] Sending OTP...");
      const otpResult = await sendOtpHandler(email, "REGISTER");

      if (!otpResult.success) {
        const errorMessage =
          otpResult.message || "Failed to send verification code";

        // Show email-specific error if it's about duplicate/existing email
        if (
          errorMessage.toLowerCase().includes("already") ||
          errorMessage.toLowerCase().includes("verified") ||
          errorMessage.toLowerCase().includes("exist")
        ) {
          setErrors((prev) => ({ ...prev, email: errorMessage }));
        }

        toast.error(errorMessage);
        return;
      }

      console.log("✅ [RECRUITER SIGNUP] OTP sent successfully");

      // Store signup info for UI purposes
      tokenStorage.setRecruiterSignupInfo?.(
        firstName,
        lastName,
        email,
        company,
      );

      // Store complete signup payload for verification page
      sessionStorage.setItem(
        "pendingRecruiterSignup",
        JSON.stringify({
          firstName,
          lastName,
          companyName: company,
          email,
          password,
          confirmPassword,
        }),
      );

      toast.success("Verification code sent! Please check your email.");
      navigate("/recruiter-email-verification", {
        state: { email, fromSignup: true },
      });
    } catch (error) {
      console.error("❌ [RECRUITER SIGNUP] Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "An error occurred. Please try again.";

      // Handle email already exists error
      if (
        errorMessage.toLowerCase().includes("already") ||
        errorMessage.toLowerCase().includes("exist")
      ) {
        setErrors((prev) => ({ ...prev, email: errorMessage }));
      }

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="flex min-h-dvh min-h-screen lg:h-screen lg:max-h-screen w-full flex-col bg-[#004AC6] lg:bg-white lg:flex-row overflow-x-hidden lg:overflow-hidden"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <RecruiterLeftHero variant="image" />

      <div className="flex w-full flex-1 lg:h-full lg:overflow-hidden">
        <div className="relative flex flex-1 items-start lg:items-center justify-center w-full lg:bg-white lg:w-1/2 px-0 lg:px-12 py-0 lg:py-8 overflow-visible lg:overflow-y-auto">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="hidden lg:flex absolute top-10 left-10 text-[#155EEF] hover:text-[#0a36a9] transition cursor-pointer p-1"
            aria-label="Go back"
          >
            <ArrowLeft size={22} />
          </button>

          <div className="w-full flex flex-col min-h-full lg:min-h-0 lg:justify-center max-w-full lg:max-w-md xl:max-w-[460px] -mt-16 sm:-mt-24 rounded-t-[32px] sm:rounded-t-[40px] bg-white px-6 py-8 sm:p-9 shadow-lg relative z-10 lg:mt-0 lg:rounded-none lg:p-0 lg:shadow-none lg:border-none">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex lg:hidden mb-6 text-[#004AC6] hover:text-[#003AA3] cursor-pointer -ml-1 w-fit transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft size={24} strokeWidth={3} />
            </button>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#101828] leading-tight mb-2 lg:mb-3">
              Recruiter Registration
            </h1>

            <p className="mb-6 lg:mb-10 text-[#667085] text-sm sm:text-base leading-relaxed">
              Expand your team with India's Top talent.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 sm:space-y-5 lg:space-y-7"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-xs font-bold uppercase tracking-wide text-[#101828] mb-1.5"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    maxLength={NAME_MAX}
                    onChange={(e) => {
                      const val = cleanName(e.target.value);
                      setFirstName(val);
                      if (touched.firstName)
                        runValidation("firstName", { firstName: val });
                    }}
                    onBlur={() => handleBlur("firstName")}
                    placeholder="John"
                    className={`w-full h-11 rounded-xl border bg-gray-50 px-4 text-sm placeholder:text-gray-400 outline-none transition ${
                      errors.firstName
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20"
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-500 font-medium">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-xs font-bold uppercase tracking-wide text-[#101828] mb-1.5"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    maxLength={NAME_MAX}
                    onChange={(e) => {
                      const val = cleanName(e.target.value);
                      setLastName(val);
                      if (touched.lastName)
                        runValidation("lastName", { lastName: val });
                    }}
                    onBlur={() => handleBlur("lastName")}
                    placeholder="Doe"
                    className={`w-full h-11 rounded-xl border bg-gray-50 px-4 text-sm placeholder:text-gray-400 outline-none transition ${
                      errors.lastName
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20"
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-500 font-medium">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-xs font-bold uppercase tracking-wide text-[#101828] mb-1.5"
                >
                  Company / Organization
                </label>

                <div className="relative">
                  <Building2
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    id="company"
                    type="text"
                    value={company}
                    maxLength={COMPANY_MAX}
                    onChange={(e) => {
                      const val = e.target.value.slice(0, COMPANY_MAX);
                      setCompany(val);
                      if (touched.company)
                        runValidation("company", { company: val });
                    }}
                    onBlur={() => handleBlur("company")}
                    placeholder="Enter Company Name"
                    className={`w-full h-11 rounded-xl border bg-gray-50 pl-11 pr-4 text-sm placeholder:text-gray-400 outline-none transition ${
                      errors.company
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20"
                    }`}
                  />
                </div>
                {errors.company && (
                  <p className="mt-1 text-xs text-red-500 font-medium">
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-wide text-[#101828] mb-1.5"
                >
                  Corporate E-mail
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    maxLength={EMAIL_MAX}
                    onChange={(e) => {
                      const val = e.target.value.slice(0, EMAIL_MAX);
                      setEmail(val);
                      if (touched.email) runValidation("email", { email: val });
                    }}
                    onBlur={() => handleBlur("email")}
                    placeholder="name@company.com"
                    className={`w-full h-11 rounded-xl border bg-gray-50 pl-11 pr-4 text-sm placeholder:text-gray-400 outline-none transition ${
                      errors.email
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                <div>
                  <label
                    htmlFor="password"
                    className="block text-xs font-bold uppercase tracking-wide text-[#101828] mb-1.5"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      maxLength={PASSWORD_MAX}
                      onChange={(e) => {
                        const val = e.target.value.slice(0, PASSWORD_MAX);
                        setPassword(val);
                        if (touched.password)
                          runValidation("password", { password: val });
                      }}
                      onBlur={() => handleBlur("password")}
                      placeholder="••••••••"
                      className={`w-full h-11 rounded-xl border bg-gray-50 pl-11 pr-10 text-sm placeholder:text-gray-400 outline-none transition ${
                        errors.password
                          ? "border-red-400 focus:border-red-500"
                          : "border-gray-200 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition cursor-pointer p-1"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs text-red-500 font-medium">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-xs font-bold uppercase tracking-wide text-[#101828] mb-1.5"
                  >
                    Confirm Password
                  </label>

                  <div className="relative">
                    <ShieldCheck
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      maxLength={PASSWORD_MAX}
                      onChange={(e) => {
                        const val = e.target.value.slice(0, PASSWORD_MAX);
                        setConfirmPassword(val);
                        if (touched.confirmPassword)
                          runValidation("confirmPassword", {
                            confirmPassword: val,
                          });
                      }}
                      onBlur={() => handleBlur("confirmPassword")}
                      placeholder="••••••••"
                      className={`w-full h-11 rounded-xl border bg-gray-50 pl-11 pr-10 text-sm placeholder:text-gray-400 outline-none transition ${
                        errors.confirmPassword
                          ? "border-red-400 focus:border-red-500"
                          : "border-gray-200 focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition cursor-pointer p-1"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-500 font-medium">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 rounded-xl bg-gradient-to-b from-[#1A5CF0] to-[#0A36A9] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md hover:opacity-95 active:scale-[0.99] disabled:opacity-60 transition-all duration-200 cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 animate-spin text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Creating Account...
                  </span>
                ) : (
                  "SignUp"
                )}
              </button>
            </form>

            <p className="text-center mt-5 text-sm text-[#667085]">
              Already have an account?{" "}
              <Link
                to="/recruiter-login"
                className="font-bold text-[#155EEF] hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
