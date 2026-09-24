import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

import ForgotPassword from "../ForgotPassword/ForgotPassword";
import RecruiterLeftHero from "../components/RecruiterLeftHero";
import {
  validateEmail,
  validatePassword,
  setAuthMeta,
} from "../utils/authValidators";
import { recruiterLogin } from "../../../services/recuriter/recruiter-auth";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const EMAIL_MAX = 100;
const PASSWORD_MAX = 50;

export default function RecruiterLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });

  useEffect(() => {
    setAuthMeta({
      title: "Recruiter Login | HireShala",
      description: "Log in to your recruiter portal to manage job postings, applications, and campus hiring.",
    });

    // Check if user was redirected from email verification
    if (location.state?.verified && location.state?.message) {
      toast.success(location.state.message, { duration: 5000 });
      
      // Pre-fill email if provided
      if (location.state?.email) {
        setEmail(location.state.email);
      }
      
      // Clear the state to prevent showing message on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleEmailBlur = () => {
    setTouched((prev) => ({ ...prev, email: true }));
    setErrors((prev) => ({
      ...prev,
      email: validateEmail(email, { isCorporate: true, maxLength: EMAIL_MAX }),
    }));
  };

  const handlePasswordBlur = () => {
    setTouched((prev) => ({ ...prev, password: true }));
    setErrors((prev) => ({
      ...prev,
      password: validatePassword(password, { minLength: 6, maxLength: PASSWORD_MAX }),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailErr = validateEmail(email, { isCorporate: true, maxLength: EMAIL_MAX });
    const passwordErr = validatePassword(password, { minLength: 6, maxLength: PASSWORD_MAX });

    setTouched({ email: true, password: true });
    setErrors({ email: emailErr, password: passwordErr });

    if (emailErr || passwordErr) return;

    setIsSubmitting(true);
    console.log("🚀 [RECRUITER LOGIN] Attempting login...");

    try {
      const result = await recruiterLogin({ email, password });

      if (result.success) {
        console.log("✅ [RECRUITER LOGIN] Login successful!");
        toast.success("Login successful! Welcome back.");
        navigate("/recruiter/dashboard");
      } else {
        console.error("❌ [RECRUITER LOGIN] Login failed:", result.message);
        toast.error(result.message || "Login failed. Please check your credentials.");

        // Set field-specific errors if available
        if (result.message?.toLowerCase().includes("email")) {
          setErrors((prev) => ({ ...prev, email: result.message }));
        } else if (result.message?.toLowerCase().includes("password")) {
          setErrors((prev) => ({ ...prev, password: result.message }));
        }
      }
    } catch (error) {
      console.error("❌ [RECRUITER LOGIN] Error during login:", error);
      toast.error("An error occurred during login. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-dvh min-h-screen lg:h-screen lg:max-h-screen w-full flex-col bg-[#004AC6] lg:bg-white lg:flex-row overflow-x-hidden lg:overflow-hidden" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>

      <RecruiterLeftHero variant="image" />

      <div className="flex w-full flex-1 lg:h-full lg:overflow-hidden">

        <div className="relative flex flex-1 items-start lg:items-center justify-center w-full lg:bg-white lg:w-1/2 px-0 lg:px-12 py-0 lg:py-8 overflow-visible lg:overflow-y-auto">

          <button
            type="button"
            onClick={() => navigate("/")}
            className="hidden lg:flex absolute top-8 left-8 text-[#155EEF] hover:text-[#0a36a9] transition cursor-pointer p-1"
            aria-label="Go back"
          >
            <ArrowLeft size={22} />
          </button>

          <div className="w-full flex flex-col min-h-full lg:min-h-0 lg:justify-center max-w-full lg:max-w-md xl:max-w-[440px] -mt-16 sm:-mt-24 rounded-t-[32px] sm:rounded-t-[40px] bg-white px-6 py-8 sm:p-9 shadow-lg relative z-10 lg:mt-0 lg:rounded-none lg:p-0 lg:shadow-none lg:border-none">

            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex lg:hidden mb-5 text-[#004AC6] cursor-pointer -ml-1 w-fit"
              aria-label="Go back"
            >
              <ArrowLeft size={24} strokeWidth={3} />
            </button>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#191C1E] tracking-tight font-manrope mb-3 lg:mb-4">
              Welcome Recruiter
            </h1>

            <p className="mb-8 sm:mb-10 lg:mb-12 text-sm sm:text-base font-normal text-[#434655] max-w-md font-inter leading-relaxed">
              Enter your details to access your recruitment dashboard.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-6 lg:gap-7">

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[#334155] font-inter"
                >
                  Corporate E-mail
                </label>

                <div className={`flex h-11 sm:h-12 items-center gap-3 border bg-[#F8FAFC] px-3.5 rounded-xl transition-all duration-150 focus-within:border-[#004AC6] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(0,74,198,0.06)] ${errors.email ? "border-red-400" : "border-[#E2E8F0]"
                  }`}>
                  <Mail size={18} className="shrink-0 text-[#94A3B8]" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    maxLength={EMAIL_MAX}
                    onChange={(e) => {
                      const val = e.target.value.slice(0, EMAIL_MAX);
                      setEmail(val);
                      if (touched.email) setErrors((prev) => ({ ...prev, email: validateEmail(val, { isCorporate: true, maxLength: EMAIL_MAX }) }));
                    }}
                    onBlur={handleEmailBlur}
                    placeholder="name@company.com"
                    className="w-full flex-1 border-none bg-transparent text-sm sm:text-base font-normal text-[#191C1E] outline-none placeholder:text-[#94A3B8] font-inter"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs font-medium text-red-500 font-inter">{errors.email}</p>}
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[#334155] font-inter"
                >
                  Password
                </label>

                <div className={`flex h-11 sm:h-12 items-center gap-3 border bg-[#F8FAFC] px-3.5 rounded-xl transition-all duration-150 focus-within:border-[#004AC6] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(0,74,198,0.06)] ${errors.password ? "border-red-400" : "border-[#E2E8F0]"
                  }`}>
                  <Lock size={18} className="shrink-0 text-[#94A3B8]" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    maxLength={PASSWORD_MAX}
                    onChange={(e) => {
                      const val = e.target.value.slice(0, PASSWORD_MAX);
                      setPassword(val);
                      if (touched.password) setErrors((prev) => ({ ...prev, password: validatePassword(val, { minLength: 6, maxLength: PASSWORD_MAX }) }));
                    }}
                    onBlur={handlePasswordBlur}
                    placeholder="Enter Your Password"
                    className="w-full flex-1 border-none bg-transparent text-sm sm:text-base font-normal text-[#191C1E] outline-none placeholder:text-[#94A3B8] font-inter"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="flex items-center text-[#94A3B8] hover:text-[#334155] transition-colors p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs font-medium text-red-500 font-inter">{errors.password}</p>}

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-xs font-semibold text-[#2563EB] hover:text-[#1d46b0] hover:underline transition-colors cursor-pointer font-inter uppercase tracking-wider"
                  >
                    FORGOT PASSWORD?
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="h-12 sm:h-14 w-full rounded-xl bg-gradient-to-b from-[#1A5CF0] to-[#0A36A9] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md hover:opacity-95 active:scale-[0.99] disabled:opacity-60 transition-all duration-200 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Logging in...
                  </span>
                ) : (
                  <>
                    Log In
                    <ArrowRight size={18} strokeWidth={2.5} />
                  </>
                )}
              </button>

            </form>

            <p className="text-center mt-4 sm:mt-5 text-sm sm:text-base font-normal text-[#434655] font-inter">
              Don't have an account?{" "}
              <Link
                to="/recruiter-signup"
                className="font-semibold text-[#004AC6] hover:underline font-inter"
              >
                Create Account
              </Link>
            </p>

          </div>
        </div>

      </div>
      {showForgotPassword && (
        <ForgotPassword onClose={() => setShowForgotPassword(false)} />
      )}
    </div>
  );
}