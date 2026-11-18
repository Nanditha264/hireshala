import privateApi from "../../../utils/api";
import ApiResponseMessage from "../../../utils/helper/apiResponseMessage";

async function changePassword({
  currentPassword,
  newPassword,
  confirmPassword,
}) {
  try {
    const response = await privateApi.patch(
      "/auth/change-password",
      {
        currentPassword,
        newPassword,
        confirmPassword,
      }
    );

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Change password failed:", err);

    return ApiResponseMessage.err(err);
  }
}
// clear not bugs
async function sendEmailOtp({ email, purpose }) {
  try {
    const response = await privateApi.post("/auth/send-otp", {
      email,
      purpose,
    });

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Send OTP failed:", err);
    return ApiResponseMessage.err(err);
  }
}
// no bugs
async function verifyEmailOtp({ email, otp, purpose }) {
  try {
    const response = await privateApi.post("/auth/verify-otp", {
      email,
      otp,
      purpose,
    });

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error(
      "Verify OTP failed:",
      err.response?.data?.message || err.message
    );

    return ApiResponseMessage.err(err);
  }
}
// for candidates change Email is doesn't work.
async function changeEmail(newEmail) {
  try {
    const response = await privateApi.patch("/auth/change-email", {
      newEmail,
    });

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Change email failed:", err);
    return ApiResponseMessage.err(err);
  }
}

async function getCurrentUser() {
  try {
    const response = await privateApi.get("/auth/me");

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Get current user failed:", err);

    return ApiResponseMessage.err(err);
  }
}

export {
  changePassword,
  sendEmailOtp,
  verifyEmailOtp,
  changeEmail,
  getCurrentUser,
};