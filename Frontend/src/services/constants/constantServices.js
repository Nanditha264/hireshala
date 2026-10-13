import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";
import { clearAuthStorage } from "../../utils/helper/storageHelper";
import PrivateApi from "../../utils/privateApi";

async function sendOtpHandler(email, purpose) {
  try {
    const response = await API.post("/auth/send-otp", {
      email: email.trim().toLowerCase(),
      purpose,
    });
    return ApiResponseMessage.success({
      message: response.data?.message || "OTP sent successfully",
    });
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function verifyOtpHandler(email, otp, purpose) {
  try {
    const response = await API.post("/auth/verify-otp", {
      email: email.trim().toLowerCase(),
      otp,
      purpose,
    });
    return ApiResponseMessage.success({
      message: response.data?.message || "OTP verified successfully",
    });
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

async function logoutHandler() {
  try {
    const response = await PrivateApi.post("/auth/logout");
    clearAuthStorage();
  } catch (error) {
    console.error("Logout API error:", error);
  } finally {
    // Always clear storage, even if API fails
    clearAuthStorage();
  }
}

async function ForotPasswordHandler(email) {
  try {
    const response = await API.post("/auth/forgot-password", { email });
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

async function VerifyPasswordHandler(email, otp) {
  try {
    const response = await API.post("/auth/verify-reset-otp", {
      email,
      otp,
    });
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

async function resetPasswordHandler(email, newPassword, confirmPassword) {
  try {
    const response = await API.post("/auth/reset-password", {
      email,
      newPassword,
      confirmPassword,
    });
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

// /auth/change-password

async function changePasswordHandler(
  currentPassword,
  newPassword,
  confirmPassword,
) {
  try {
    const response = await API.patch("/auth/change-password", {
      currentPassword,
      newPassword,
      confirmPassword,
    });
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

async function changeEmailHandler(newEmail) {
  try {
    const response = await API.patch("/auth/change-email", { newEmail });
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

export {
  changeEmailHandler,
  sendOtpHandler,
  changePasswordHandler,
  resetPasswordHandler,
  ForotPasswordHandler,
  logoutHandler,
  verifyOtpHandler,
  VerifyPasswordHandler,
};
