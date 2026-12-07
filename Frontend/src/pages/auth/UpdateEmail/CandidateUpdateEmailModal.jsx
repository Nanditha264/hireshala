import toast from "react-hot-toast";
import UpdateEmail from "./UpdateEmail";
import {
  sendEmailOtp,
  verifyEmailOtp,
  changeEmail,
} from "../../../services/candidate/candidate-auth/candidate-change";

const getErrorMessage = (response, fallback) =>
  response?.error?.message || response?.message || fallback;

export default function CandidateUpdateEmailModal({
  isOpen,
  onClose,
  currentUserEmail,
  onEmailUpdated,
}) {
  return (
    <UpdateEmail
      isOpen={isOpen}
      onClose={onClose}
      currentUserEmail={currentUserEmail}
      onSendOtp={async (email) => {
        const response = await sendEmailOtp({
          email,
          purpose: "CHANGE_EMAIL_CURRENT",
        });
        if (!response.success) {
          throw new Error(getErrorMessage(response, "Failed to send OTP."));
        }
      }}
      onVerifyOtp={async ({ email, otp }) => {
        const response = await verifyEmailOtp({
          email,
          otp,
          purpose: "CHANGE_EMAIL_CURRENT",
        });
        if (!response.success) {
          throw new Error(
            getErrorMessage(response, "OTP verification failed."),
          );
        }
        return true;
      }}
      onSendNewOtp={async (email) => {
        const response = await sendEmailOtp({
          email,
          purpose: "CHANGE_EMAIL",
        });
        if (!response.success) {
          throw new Error(
            getErrorMessage(response, "Failed to send email OTP."),
          );
        }
      }}
      onVerifyNewOtp={async ({ email, otp }) => {
        const response = await verifyEmailOtp({
          email,
          otp,
          purpose: "CHANGE_EMAIL",
        });
        if (!response.success) {
          throw new Error(
            getErrorMessage(response, "OTP verification failed."),
          );
        }
        return true;
      }}
      onSubmit={async ({ newEmail }) => {
        const normalizedEmail = newEmail.trim().toLowerCase();
        const response = await changeEmail(normalizedEmail);
        if (!response.success) {
          throw new Error(
            getErrorMessage(response, "Failed to update email."),
          );
        }
        onEmailUpdated?.(normalizedEmail, response.data);
        toast.success("Email updated successfully!");
        return true;
      }}
    />
  );
}
