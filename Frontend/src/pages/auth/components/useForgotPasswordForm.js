import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import {
  ForotPasswordHandler,
  VerifyPasswordHandler,
  resetPasswordHandler,
} from "../../../services/constants/constantServices";

export const OTP_LENGTH = 6;
export const RESEND_SECONDS = 60;

export const formatTime = (totalSeconds) => {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
};

export const isValidEmail = (value) =>
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);

export const validatePassword = (password) => {
  if (!password || password.length < 8)
    return "Password must be at least 8 characters";

  if (!/[A-Z]/.test(password))
    return "Password must include at least one uppercase letter";

  if (!/[a-z]/.test(password))
    return "Password must include at least one lowercase letter";

  if (!/\d/.test(password))
    return "Password must include at least one number";

  if (!/[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\/;']/.test(password))
    return "Password must include at least one special character";

  return "";
};

export const getSendOtpResult = (email, showPopupOnSend) => {
  if (!email) {
    return {
      error: "Please enter your registered email address",
    };
  }

  if (!isValidEmail(email)) {
    return {
      error: "Please enter a valid email address",
    };
  }

  return {
    error: "",
    otpSent: true,
    showPopup: showPopupOnSend,
  };
};

export const getUpdatePasswordError = (
  emailVerified,
  newPassword,
  confirmPassword,
) => {
  if (!emailVerified) {
    return "Please verify your email before updating password";
  }

  const err = validatePassword(newPassword);

  if (err) return err;

  if (newPassword !== confirmPassword) {
    return "Passwords do not match";
  }

  return "";
};

/**
 * Calculate the next OTP state.
 *
 * Handles:
 * - Single digit input
 * - Pasting multiple digits
 * - Typing a second digit into an already-filled OTP box
 */
export const getNextOtpData = (otpArray, index, rawValue) => {
  const digits = rawValue.replace(/\D/g, "");
  const next = [...otpArray];

  // Handle paste: fill multiple fields from current index
  if (digits.length > 1) {
    // If user typed a second digit into an already-filled box,
    // take the newest character and keep the current box.
    if (digits.length === 2 && otpArray[index]) {
      const char = digits[1];
      next[index] = char;

      const shouldFocusNext = Boolean(
        char && index < OTP_LENGTH - 1,
      );

      return {
        next,
        shouldFocusNext,
        fillCount: 1,
      };
    }

    for (
      let i = 0;
      i < digits.length && index + i < OTP_LENGTH;
      i++
    ) {
      next[index + i] = digits[i];
    }

    const shouldFocusNext = digits.length >= OTP_LENGTH;

    return {
      next,
      shouldFocusNext,
      fillCount: digits.length,
    };
  }

  // Handle single digit or clear
  const digit = digits.slice(-1);

  next[index] = digit;

  const shouldFocusNext = Boolean(
    digit && index < OTP_LENGTH - 1,
  );

  return {
    next,
    shouldFocusNext,
    fillCount: 1,
  };
};

export function useForgotPasswordForm({
  onSubmitSuccess,
  showPopupOnSend,
}) {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(
    new Array(OTP_LENGTH).fill(""),
  );

  const [emailVerified, setEmailVerified] = useState(false);

  const [resendSecondsLeft, setResendSecondsLeft] =
    useState(RESEND_SECONDS);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [showNewPassword, setShowNewPassword] =
    useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [passwordError, setPasswordError] =
    useState("");

  // Separate loading states
  const [isSendingOtp, setIsSendingOtp] =
    useState(false);

  const [isVerifyingOtp, setIsVerifyingOtp] =
    useState(false);

  const [isUpdatingPassword, setIsUpdatingPassword] =
    useState(false);

  const isLoading =
    isSendingOtp ||
    isVerifyingOtp ||
    isUpdatingPassword;

  const otpRefs = useRef([]);
  const lastAttemptedOtpRef = useRef("");

  useEffect(() => {
    if (!showOtpPopup) return;

    const t = setTimeout(() => {
      setShowOtpPopup(false);
    }, 1000);

    return () => clearTimeout(t);
  }, [showOtpPopup]);

  useEffect(() => {
    const isTimerActive =
      otpSent &&
      !emailVerified &&
      resendSecondsLeft > 0;

    if (!isTimerActive) return;

    const timerId = setInterval(() => {
      setResendSecondsLeft((prev) =>
        Math.max(0, prev - 1),
      );
    }, 1000);

    return () => clearInterval(timerId);
  }, [
    otpSent,
    emailVerified,
    resendSecondsLeft,
  ]);

  // Auto-verify OTP when all digits are filled
  useEffect(() => {
    const otpCode = otp.join("");

    if (
      otpCode.length === OTP_LENGTH &&
      !emailVerified &&
      !isVerifyingOtp &&
      email.trim() &&
      lastAttemptedOtpRef.current !== otpCode
    ) {
      lastAttemptedOtpRef.current = otpCode;
      handleVerifyEmail(otpCode);
    } else if (otpCode.length < OTP_LENGTH) {
      lastAttemptedOtpRef.current = "";
    }
  }, [
    otp,
    emailVerified,
    isVerifyingOtp,
    email,
  ]);

  const handleSendOtp = async () => {
    const result = getSendOtpResult(
      email,
      showPopupOnSend,
    );

    if (result.error) {
      setEmailError(result.error);
      toast.error(result.error);
      return;
    }

    setIsSendingOtp(true);

    try {
      const response = await ForotPasswordHandler(
        email.trim(),
      );

      if (response.success) {
        setEmailError("");
        setOtpSent(true);
        setResendSecondsLeft(RESEND_SECONDS);

        if (result.showPopup) {
          setShowOtpPopup(true);
        }

        toast.success(
          response.data?.message ||
            "OTP sent successfully",
        );

        setTimeout(() => {
          otpRefs.current[0]?.focus();
        }, 100);
      } else {
        const errorMessage =
          response.data?.message ||
          response.message ||
          "Failed to send OTP";

        setEmailError(errorMessage);
        toast.error(errorMessage);
      }
    } catch (error_) {
      const errorMessage =
        "Failed to send OTP. Please try again.";

      setEmailError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleResendOtp = async () => {
    if (
      resendSecondsLeft > 0 ||
      isSendingOtp
    ) {
      return;
    }

    setIsSendingOtp(true);

    try {
      const response = await ForotPasswordHandler(
        email.trim(),
      );

      if (response.success) {
        setResendSecondsLeft(RESEND_SECONDS);

        if (showPopupOnSend) {
          setShowOtpPopup(true);
        }

        toast.success(
          response.data?.message ||
            "OTP resent successfully",
        );
      } else {
        const errorMessage =
          response.data?.message ||
          response.message ||
          "Failed to resend OTP";

        toast.error(errorMessage);
      }
    } catch (error_) {
      toast.error(
        "Failed to resend OTP. Please try again.",
      );
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleOtpChange = (index, value) => {
    const {
      next,
      shouldFocusNext,
      fillCount,
    } = getNextOtpData(
      otp,
      index,
      value,
    );

    setOtp(next);

    // For paste: focus the last filled field
    if (fillCount > 1) {
      const targetIndex = Math.min(
        index + fillCount - 1,
        OTP_LENGTH - 1,
      );

      otpRefs.current[targetIndex]?.focus();
    } else if (shouldFocusNext) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        // Clear digit in current box
        e.preventDefault();

        const next = [...otp];
        next[index] = "";

        setOtp(next);
      } else if (index > 0) {
        // Move to previous box, clear it, and focus it
        e.preventDefault();

        const next = [...otp];
        next[index - 1] = "";

        setOtp(next);

        otpRefs.current[index - 1]?.focus();
      }
    } else if (
      e.key === "ArrowLeft" &&
      index > 0
    ) {
      e.preventDefault();

      otpRefs.current[index - 1]?.focus();
    } else if (
      e.key === "ArrowRight" &&
      index < OTP_LENGTH - 1
    ) {
      e.preventDefault();

      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (index, pastedText) => {
    const digits = pastedText
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!digits) return;

    const next = [...otp];

    const startIdx =
      digits.length === OTP_LENGTH ? 0 : index;

    for (
      let i = 0;
      i < digits.length &&
      startIdx + i < OTP_LENGTH;
      i++
    ) {
      next[startIdx + i] = digits[i];
    }

    setOtp(next);

    const targetFocus = Math.min(
      startIdx + digits.length,
      OTP_LENGTH - 1,
    );

    otpRefs.current[targetFocus]?.focus();
  };

  const handleVerifyEmail = async (overrideOtp) => {
    const rawCode =
      typeof overrideOtp === "string"
        ? overrideOtp
        : otp.join("");

    const code = rawCode.trim();

    if (!email.trim()) {
      toast.error(
        "Please enter your registered email address",
      );
      return;
    }

    if (code.length !== OTP_LENGTH) {
      toast.error(
        `Please enter all ${OTP_LENGTH} digits of the OTP`,
      );
      return;
    }

    if (
      isVerifyingOtp ||
      emailVerified
    ) {
      return;
    }

    setIsVerifyingOtp(true);

    try {
      const response =
        await VerifyPasswordHandler(
          email.trim(),
          code,
        );

      if (response.success) {
        setEmailVerified(true);

        toast.success(
          response.data?.message ||
            "Email verified successfully",
        );
      } else {
        const errorMessage =
          response.data?.message ||
          "OTP verification failed";

        toast.error(errorMessage);
      }
    } catch (error_) {
      toast.error(
        "Failed to verify OTP. Please try again.",
      );
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    if (e?.preventDefault) {
      e.preventDefault();
    }

    const error = getUpdatePasswordError(
      emailVerified,
      newPassword,
      confirmPassword,
    );

    if (error) {
      setPasswordError(error);
      toast.error(error);
      return;
    }

    if (isUpdatingPassword) {
      return;
    }

    setIsUpdatingPassword(true);

    try {
      const response =
        await resetPasswordHandler(
          email.trim(),
          newPassword,
          confirmPassword,
        );

      if (response.success) {
        setPasswordError("");

        toast.success(
          response.data?.message ||
            "Password reset successfully",
        );

        onSubmitSuccess?.({
          email,
          newPassword,
        });
      } else {
        const errorMessage =
          response.data?.message ||
          "Failed to reset password";

        setPasswordError(errorMessage);
        toast.error(errorMessage);
      }
    } catch (error_) {
      const errorMessage =
        "Failed to reset password. Please try again.";

      setPasswordError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const otpComplete =
    otp.join("").length === OTP_LENGTH;

  const canUpdate =
    emailVerified &&
    validatePassword(newPassword) === "" &&
    newPassword === confirmPassword;

  return {
    email,
    setEmail,

    emailError,
    setEmailError,

    otpSent,
    otp,

    emailVerified,

    resendSecondsLeft,

    newPassword,
    setNewPassword,

    confirmPassword,
    setConfirmPassword,

    showOtpPopup,
    setShowOtpPopup,

    showNewPassword,
    setShowNewPassword,

    showConfirmPassword,
    setShowConfirmPassword,

    passwordError,
    setPasswordError,

    otpRefs,

    handleSendOtp,
    handleResendOtp,

    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,

    handleVerifyEmail,
    handleUpdatePassword,

    otpComplete,
    canUpdate,

    isLoading,
    isSendingOtp,
    isVerifyingOtp,
    isUpdatingPassword,
  };
}