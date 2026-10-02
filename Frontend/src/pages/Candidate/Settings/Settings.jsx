import { useEffect, useState } from "react";
import { ShieldCheck, Mail } from "lucide-react";
import toast from "react-hot-toast";
import UpdatePassword from "../../auth/UpdatePassword/UpdatePassword";
import UpdateEmail from "../../auth/UpdateEmail/UpdateEmail";

import {
  sendEmailOtp,
  verifyEmailOtp,
  getCurrentUser,
} from "../../../services/candidate/candidate-auth/candidate-change";

import {
  getEmailPreferences,
  updateEmailPreferences,
} from "../../../services/candidate/candidate-settings";

// ============================================================
// EMAIL PREFERENCE OPTIONS
// ============================================================

const prefsInit = [
  {
    key: "jobs",
    title: "Jobs and Internships",
    desc: "Get emails about new job openings, internships, and recruiter programs.",
  },
  {
    key: "status",
    title: "Application & Profile Status Updates",
    desc: "Get emails when recruiters view your application or send you messages.",
  },
  {
    key: "guidance",
    title: "Professional & Guidance Content",
    desc: "Receive helpful career guidance updates.",
  },
];

// ============================================================
// TOGGLE COMPONENT
// ============================================================

const Toggle = ({ on, onClick, disabled }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={on}
      className={`w-11 h-6 shrink-0 rounded-full transition-colors duration-300 flex items-center px-0.5 ${
        on ? "bg-[#001D54]" : "bg-gray-200"
      } ${
        disabled
          ? "opacity-60 cursor-not-allowed"
          : "cursor-pointer"
      }`}
    >
      <span
        className={`w-5 h-5 rounded-full bg-white border border-gray-300 transition-transform duration-300 ${
          on ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
};

// ============================================================
// SETTINGS PAGE
// ============================================================

export default function Settings() {
  // ============================================================
  // CURRENT USER
  // ============================================================

  const [currentUser, setCurrentUser] = useState(null);

  // ============================================================
  // EMAIL PREFERENCES
  // ============================================================

  const [prefs, setPrefs] = useState({
    jobs: false,
    status: false,
    guidance: false,
  });

  const [isPrefsLoading, setIsPrefsLoading] = useState(true);
  const [updatingPreference, setUpdatingPreference] = useState(false);

  // ============================================================
  // MODAL STATES
  // ============================================================

  const [isPasswordModalOpen, setIsPasswordModalOpen] =
    useState(false);

  const [isEmailModalOpen, setIsEmailModalOpen] =
    useState(false);

  // ============================================================
  // GET CURRENT USER
  // ============================================================

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();

        console.log("Current user response:", response);

        if (response.success) {
          setCurrentUser(response.data.data);
        } else {
          console.error(
            "Failed to get current user:",
            response.message
          );
        }
      } catch (error) {
        console.error(
          "Failed to fetch current user:",
          error
        );
      }
    };

    fetchCurrentUser();
  }, []);

  // ============================================================
  // GET EMAIL PREFERENCES
  // ============================================================

  useEffect(() => {
    const fetchEmailPreferences = async () => {
      try {
        setIsPrefsLoading(true);

        const response = await getEmailPreferences();

        console.log(
          "EMAIL PREFERENCES RESPONSE:",
          response
        );

        if (response.success) {
          /*
           * Your ApiResponseMessage is likely returning:
           *
           * response.data.data
           *
           * because the backend itself returns:
           *
           * {
           *   success: true,
           *   data: {
           *     jobsAndInternships: true
           *   }
           * }
           */

          const data = response.data?.data || response.data;

          console.log(
            "EMAIL PREFERENCES DATA:",
            data
          );

          setPrefs({
            jobs: data?.jobsAndInternships ?? false,
            status:
              data?.applicationAndProfileUpdates ?? false,
            guidance:
              data?.professionalAndGuidanceContent ?? false,
          });
        } else {
          console.error(
            "Failed to get email preferences:",
            response.message
          );
        }
      } catch (error) {
        console.error(
          "Failed to fetch email preferences:",
          error
        );
      } finally {
        setIsPrefsLoading(false);
      }
    };

    fetchEmailPreferences();
  }, []);

  // ============================================================
  // UPDATE EMAIL PREFERENCE
  // ============================================================

  const toggle = async (key) => {
    if (updatingPreference) {
      return;
    }

    // Save old state in case API fails
    const previousPrefs = { ...prefs };

    // ==========================================================
    // UPDATE UI IMMEDIATELY
    // ==========================================================

    const updatedPrefs = {
      ...prefs,
      [key]: !prefs[key],
    };

    setPrefs(updatedPrefs);

    // ==========================================================
    // CREATE API PAYLOAD
    // ==========================================================

    const payload = {
      jobsAndInternships: updatedPrefs.jobs,
      applicationAndProfileUpdates: updatedPrefs.status,
      professionalAndGuidanceContent: updatedPrefs.guidance,
    };

    console.log(
      "PATCH EMAIL PREFERENCES:",
      payload
    );

    try {
      setUpdatingPreference(true);

      const response =
        await updateEmailPreferences(payload);

      console.log(
        "PATCH RESPONSE:",
        response
      );

      if (response.success) {
        /*
         * API successfully updated.
         *
         * Keep the state that we already changed.
         *
         * We can optionally sync with backend response.
         */

        const data =
          response.data?.data || response.data;

        console.log(
          "UPDATED EMAIL PREFERENCES:",
          data
        );

        if (data) {
          setPrefs({
            jobs:
              data.jobsAndInternships ??
              updatedPrefs.jobs,

            status:
              data.applicationAndProfileUpdates ??
              updatedPrefs.status,

            guidance:
              data.professionalAndGuidanceContent ??
              updatedPrefs.guidance,
          });
        }
      } else {
        // ======================================================
        // API FAILED → ROLLBACK UI
        // ======================================================

        console.error(
          "Failed to update email preferences:",
          response.message
        );

        setPrefs(previousPrefs);
      }
    } catch (error) {
      // ========================================================
      // API ERROR → ROLLBACK UI
      // ========================================================

      console.error(
        "Failed to update email preferences:",
        error
      );

      setPrefs(previousPrefs);
    } finally {
      setUpdatingPreference(false);
    }
  };

  // ============================================================
  // RETURN
  // ============================================================

  return (
    <div className="w-full max-w-[1134px] mx-auto py-6 sm:py-10 px-4 sm:px-8 font-['Inter']">

      {/* ======================================================
          PAGE HEADER
      ====================================================== */}

      <h1 className="text-2xl sm:text-[30px] font-bold leading-tight sm:leading-[38px] tracking-[-0.6px] text-[#121C28]">
        Settings & Privacy
      </h1>

      <p className="text-sm sm:text-base text-[#575F6B] mt-1">
        Manage your account security, notifications, and
        personal data access.
      </p>

      {/* ======================================================
          ACCOUNT SETTINGS
      ====================================================== */}

      <section className="mt-12 sm:mt-16">

        <h2 className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-[#001D54]">
          <ShieldCheck size={20} />
          Account Settings
        </h2>

        <div className="flex gap-4 sm:gap-[76px] mt-8 flex-wrap">

          {/* ==================================================
              CHANGE PASSWORD
          ================================================== */}

          <div className="w-full bg-[#FFFFFF] sm:w-[490px] border border-[#C3C6D5] rounded-xl p-5 sm:p-6">

            <h3 className="text-sm font-bold text-[#121C28]">
              Change Password
            </h3>

            <p className="text-sm text-[#575F6B] mt-1 mb-5">
              Update your login password anytime.
            </p>

            <button
              type="button"
              onClick={() =>
                setIsPasswordModalOpen(true)
              }
              className="w-full border-2 border-[#C3C6D5] rounded-lg py-2 px-4 text-[14px] leading-[20px] tracking-[0px] font-semibold text-center text-[#121C28]"
            >
              Update Password
            </button>

          </div>

          {/* ==================================================
              EMAIL ADDRESS
          ================================================== */}

          <div className="w-full bg-[#FFFFFF] sm:w-[490px] border border-[#C3C6D5] rounded-xl p-5 sm:p-6">

            <h3 className="text-sm font-bold text-[#121C28]">
              Email Address
            </h3>

            <p className="text-sm text-[#001D54] mt-1 mb-5">
              {currentUser?.email || "Loading..."}
            </p>

            <button
              type="button"
              onClick={() =>
                setIsEmailModalOpen(true)
              }
              className="w-full border-2 border-[#C3C6D5] rounded-lg py-2 px-4 text-[14px] leading-[20px] tracking-[0px] font-semibold text-center text-[#121C28]"
            >
              Update Email
            </button>

          </div>

        </div>
      </section>





      {/* ======================================================
          UPDATE PASSWORD MODAL
      ====================================================== */}

      <UpdatePassword
        isOpen={isPasswordModalOpen}
        onClose={() =>
          setIsPasswordModalOpen(false)
        }
        onSubmit={(data) => {
          console.log(
            "Password update data:",
            data
          );
toast.success("Password updated successfully!");
          setIsPasswordModalOpen(false);
        }}
        onForgotPassword={() => {
          console.log(
            "Forgot password clicked"
          );
        }}
      />

      {/* ======================================================
          UPDATE EMAIL MODAL
      ====================================================== */}

      <UpdateEmail
        isOpen={isEmailModalOpen}
        onClose={() =>
          setIsEmailModalOpen(false)
        }
        currentUserEmail={currentUser?.email}

        // ======================================================
        // SEND OTP
        // ======================================================

        onSendOtp={async (email) => {
          const response = await sendEmailOtp({
            email,
            purpose: "FORGOT_PASSWORD",
          });

          if (!response.success) {
            throw new Error(
              response.message
            );
          }
        }}

        // ======================================================
        // VERIFY OTP
        // ======================================================

        onVerifyOtp={async ({
          email,
          otp,
        }) => {
          const response =
            await verifyEmailOtp({
              email,
              otp,
              purpose: "FORGOT_PASSWORD",
            });

          if (!response.success) {
            throw new Error(
              response.message
            );
          }

          return true;
        }}

        // ======================================================
        // SUBMIT EMAIL CHANGE
        // ======================================================

        onSubmit={async ({
          currentEmail,
          newEmail,
        }) => {
          console.log(
            "Current email:",
            currentEmail
          );

          console.log(
            "New email:",
            newEmail
          );

          const response =
            await sendEmailOtp({
              email: newEmail,
              purpose: "CHANGE_EMAIL",
            });

          if (!response.success) {
            throw new Error(
              response.message
            );
          }

          return true;
        }}
      />

    </div>
  );
}