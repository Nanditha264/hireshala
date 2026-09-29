import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";
import {
  clearAuthStorage,
  safeSetItem,
} from "../../utils/helper/storageHelper";
import PrivateApi from "../../utils/privateApi";
import { tokenStorage } from "../../utils/helper/tokenStorage";

console.log("✨ [AUTH SERVICE] Recruiter auth service loaded successfully!");
console.log("📡 [AUTH SERVICE] API Base URL:", API.defaults.baseURL);

async function recruiterSignup({
  firstName,
  lastName,
  companyName,
  email,
  password,
  confirmPassword,
}) {
  try {
    console.log("🚀 [SIGNUP] Starting recruiter signup...");
    console.log("📝 [SIGNUP] Data:", {
      firstName,
      lastName,
      companyName,
      email: email.substring(0, 3) + "***", // Partial email for privacy
      passwordLength: password.length,
    });

    const response = await API.post("/recruiter/signup", {
      firstName,
      lastName,
      companyName,
      email,
      password,
      confirmPassword,
    });

    console.log("✅ [SIGNUP] Success! Response:", response.data);
    // Signup does not return token - user must verify email via OTP first
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("❌ [SIGNUP] Error occurred:", {
      message: err.message,
      status: err.response?.status,
      data: err.response?.data,
      code: err.code,
    });
    return ApiResponseMessage.err(err);
  }
}
function extractUserRole(responseData, token) {
  let role =
    responseData?.data?.user?.role ||
    responseData?.data?.user?.userRole ||
    responseData?.data?.user?.type ||
    responseData?.data?.user?.userType ||
    responseData?.data?.user?.roleName ||
    responseData?.data?.role ||
    responseData?.data?.userRole ||
    responseData?.data?.type ||
    responseData?.data?.userType ||
    responseData?.data?.roleName ||
    responseData?.user?.role ||
    responseData?.user?.userRole ||
    responseData?.role;

  if (!role && token) {
    try {
      const payloadObj = tokenStorage.getPayload(token);
      if (payloadObj?.valid && payloadObj?.payload) {
        const p = payloadObj.payload;
        role = p.role || p.userRole || p.type || p.userType || p.roleName;
      }
    } catch (e) {
      // Ignore payload decode errors
    }
  }

  return role ? String(role).toLowerCase() : "";
}

//login
async function recruiterLogin({ email, password }) {
  try {
    console.log("🚀 [LOGIN] Starting recruiter login...");
    console.log("📝 [LOGIN] Email:", email.substring(0, 3) + "***");

    const response = await API.post("/auth/login", {
      email,
      password,
    });

    console.log("✅ [LOGIN] Login successful! Full Response:", response.data);

    if (response.data?.data?.accessToken) {
      const token = response.data.data.accessToken;
      const detectedRole = extractUserRole(response.data, token);

      const isAllowedRecruiterRole =
        detectedRole === "" ||
        detectedRole === "recruiter" ||
        detectedRole === "employer" ||
        detectedRole === "company";

      if (!isAllowedRecruiterRole) {
        clearAuthStorage();
        return ApiResponseMessage.err({
          response: {
            data: {
              message:
                "Access denied. Recruiter login is strictly for recruiter/employer accounts. Candidates cannot log in here.",
            },
          },
        });
      }

      clearAuthStorage();
      tokenStorage.setToken(token);
      safeSetItem("userRole", detectedRole || "recruiter");

      // Fetch recruiter profile data after token is set
      try {
        console.log("📥 [LOGIN] Fetching recruiter profile...");
        const profileResponse = await PrivateApi.get("/recruiter/profile");

        console.log("🔍 [LOGIN] Profile API full response:", profileResponse);
        console.log("🔍 [LOGIN] Profile data.data:", profileResponse.data?.data);

        if (profileResponse.data?.data) {
          const recruiter = profileResponse.data.data;
          recruiter.role = recruiter.role || detectedRole || "recruiter";
          console.log("👤 [LOGIN] Recruiter object:", recruiter);

          // Store user data
          safeSetItem("user", JSON.stringify(recruiter));

          // Store recruiter info
          const recruiterEmail = recruiter.email || recruiter.corporateEmail || email || "";

          tokenStorage.setRecruiterSignupInfo?.(
            recruiter.firstName || "",
            recruiter.lastName || "",
            recruiterEmail,
            recruiter.companyName || "",
          );

          console.log("✅ [LOGIN] Data stored in localStorage!");
        } else {
          console.error("❌ [LOGIN] No data in profile response!");
          clearAuthStorage();
          return ApiResponseMessage.err({
            response: {
              data: {
                message:
                  "Access denied. Your account is not registered as a recruiter.",
              },
            },
          });
        }
      } catch (profileError) {
        console.error("⚠️ [LOGIN] Profile fetch failed:", profileError);

        clearAuthStorage();
        return ApiResponseMessage.err({
          response: {
            data: {
              message:
                "Access denied. Your account is not registered as a recruiter.",
            },
          },
        });
      }
    }

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("❌ [LOGIN] Error occurred:", {
      message: err.message,
      status: err.response?.status,
      data: err.response?.data,
    });
    return ApiResponseMessage.err(err);
  }
}

async function sendOtpHandler(email, purpose) {
  try {
    console.log("=== sendOtpHandler Called ===");
    console.log("Email:", email);
    console.log("Purpose:", purpose);

    const response = await API.post("/auth/send-otp", {
      email: email.trim().toLowerCase(),
      purpose,
    });

    console.log("=== sendOtpHandler Response ===");
    console.log("Response:", response.data);

    return ApiResponseMessage.success({
      message: response.data?.message || "OTP sent successfully",
    });
  } catch (err) {
    console.error("=== sendOtpHandler Error ===");
    console.error("Error:", err);
    console.error("Response Data:", err.response?.data);
    return ApiResponseMessage.err(err);
  }
}

async function verifyOtpHandler(email, otp, purpose) {
  try {
    console.log("=== verifyOtpHandler Called ===");
    console.log("Email:", email);
    console.log("OTP:", otp);
    console.log("Purpose:", purpose);

    const response = await API.post("/auth/verify-otp", {
      email: email.trim().toLowerCase(),
      otp,
      purpose,
    });

    console.log("=== verifyOtpHandler Response ===");
    console.log("Response:", response.data);

    return ApiResponseMessage.success({
      message: response.data?.message || "OTP verified successfully",
    });
  } catch (error) {
    console.error("=== verifyOtpHandler Error ===");
    console.error("Error:", error);
    console.error("Response Data:", error.response?.data);
    return ApiResponseMessage.err(error);
  }
}

async function logoutHandler() {
  console.log("🚪 [LOGOUT] Starting logout process...");
  try {
    const response = await PrivateApi.post("/auth/logout");
    console.log("✅ [LOGOUT] Logout API call successful:", response.data);
    clearAuthStorage();
    console.log("✅ [LOGOUT] Auth storage cleared");
  } catch (error) {
    console.error("❌ [LOGOUT] Logout API error:", error);
    console.log("⚠️ [LOGOUT] Clearing storage anyway...");
  } finally {
    // Always clear storage, even if API fails
    clearAuthStorage();
    console.log("✅ [LOGOUT] Logout completed, storage cleared");
  }
}

async function ForotPasswordHandler(email) {
  try {
    const response = await API.post("/auth/forgot-password", {
      email,
    });
    console.log("password forgot", response);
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
    console.log("verify reset otp", response.data);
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
    console.log("reset password handler", response.data);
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
    console.log("change password", response.data);
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

async function changeEmailHandler(newEmail) {
  try {
    const response = await API.patch("/auth/change-email", {
      newEmail,
    });
    console.log("change email handler", response.data);
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

export {
  recruiterSignup,
  recruiterLogin,
  changeEmailHandler,
  sendOtpHandler,
  changePasswordHandler,
  resetPasswordHandler,
  ForotPasswordHandler,
  logoutHandler,
  verifyOtpHandler,
  VerifyPasswordHandler,
};
//export
export default recruiterSignup;
