import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Mail,
  KeyRound,
  CheckCircle2,
  Lock,
} from "lucide-react";
import toast from "react-hot-toast";
import UpdatePassword from "../../auth/UpdatePassword/UpdatePassword";
import UpdateEmail from "../../auth/UpdateEmail/UpdateEmail";

import {
  sendEmailOtp,
  verifyEmailOtp,
  getCurrentUser,
} from "../../../services/candidate/candidate-auth/candidate-change";

export default function Settings() {
  const [currentUser, setCurrentUser] = useState(null);

  // Modal states
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  // Fetch current user
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        if (response.success) {
          setCurrentUser(response.data?.data || response.data);
        }
      } catch (error) {
        console.error("Failed to fetch current user:", error);
      }
    };

    fetchCurrentUser();
  }, []);

  const userInitial =
    currentUser?.name?.charAt(0)?.toUpperCase() ||
    currentUser?.email?.charAt(0)?.toUpperCase() ||
    "S";

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-8 sm:py-12">
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* ======================================================
            PAGE HEADER
        ====================================================== */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Settings & Security
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 font-normal">
            Manage your personal login credentials, email address, and account protection.
          </p>
        </div>

        {/* ======================================================
            ACCOUNT PROFILE SUMMARY CARD
        ====================================================== */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#0052CC] text-white font-bold text-xl flex items-center justify-center shrink-0 shadow-sm">
              {userInitial}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-base sm:text-lg text-slate-900 truncate">
                  {currentUser?.name || "Student Account"}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>ACTIVE</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 truncate mt-0.5">
                {currentUser?.email || "Loading account..."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-50 border border-slate-200/70 rounded-xl px-3.5 py-2 self-start sm:self-auto shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#0052CC]" />
            <span>Account Protected</span>
          </div>
        </div>

        {/* ======================================================
            CREDENTIALS MANAGEMENT LIST
        ====================================================== */}
        <div className="rounded-2xl border border-slate-200/90 bg-white shadow-2xs divide-y divide-slate-100 overflow-hidden">
          {/* Row 1: Login Password */}
          <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:bg-slate-50/40 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#0052CC] flex items-center justify-center shrink-0 mt-0.5">
                <KeyRound className="w-5 h-5 stroke-[2]" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900">
                  Login Password
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-xl font-normal leading-relaxed">
                  Set a unique password to safeguard your account from unauthorized access.
                </p>
                <div className="mt-2 text-xs font-mono tracking-widest text-slate-400 select-none">
                  ••••••••••••••••
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPasswordModalOpen(true)}
              className="h-10 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 active:scale-98 text-slate-800 font-semibold text-xs sm:text-sm px-5 transition-all shadow-2xs cursor-pointer shrink-0"
            >
              <span>Update Password</span>
            </button>
          </div>

          {/* Row 2: Email Address */}
          <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:bg-slate-50/40 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <Mail className="w-5 h-5 stroke-[2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900">
                    Primary Email
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Verified</span>
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-xl font-normal leading-relaxed">
                  Your primary email address is used to receive application updates and account recovery notices.
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-800">
                  {currentUser?.email || "Loading..."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsEmailModalOpen(true)}
              className="h-10 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 active:scale-98 text-slate-800 font-semibold text-xs sm:text-sm px-5 transition-all shadow-2xs cursor-pointer shrink-0"
            >
              <span>Update Email</span>
            </button>
          </div>
        </div>

        {/* ======================================================
            SECURITY & PRIVACY GUARANTEE
        ====================================================== */}


        {/* ======================================================
            UPDATE PASSWORD MODAL
        ====================================================== */}
        <UpdatePassword
          isOpen={isPasswordModalOpen}
          onClose={() => setIsPasswordModalOpen(false)}
          onSubmit={(data) => {
            console.log("Password update data:", data);
            toast.success("Password updated successfully!");
            setIsPasswordModalOpen(false);
          }}
          onForgotPassword={() => {
            console.log("Forgot password clicked");
          }}
        />

        {/* ======================================================
            UPDATE EMAIL MODAL
        ====================================================== */}
        <UpdateEmail
          isOpen={isEmailModalOpen}
          onClose={() => setIsEmailModalOpen(false)}
          currentUserEmail={currentUser?.email}
          onSendOtp={async (email) => {
            const response = await sendEmailOtp({
              email,
              purpose: "FORGOT_PASSWORD",
            });
            if (!response.success) {
              throw new Error(response.message);
            }
          }}
          onVerifyOtp={async ({ email, otp }) => {
            const response = await verifyEmailOtp({
              email,
              otp,
              purpose: "FORGOT_PASSWORD",
            });
            if (!response.success) {
              throw new Error(response.message);
            }
            return true;
          }}
          onSubmit={async ({ currentEmail, newEmail }) => {
            const response = await sendEmailOtp({
              email: newEmail,
              purpose: "CHANGE_EMAIL",
            });
            if (!response.success) {
              throw new Error(response.message);
            }
            return true;
          }}
        />
      </div>
    </main>
  );
}