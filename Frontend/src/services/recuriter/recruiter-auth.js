import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";
import {
  clearAuthStorage,
  safeSetItem,
} from "../../utils/helper/storageHelper";
import PrivateApi from "../../utils/privateApi";
import { tokenStorage } from "../../utils/helper/tokenStorage";

async function recruiterSignup({
  firstName,
  lastName,
  companyName,
  companyId,
  email,
  password,
  confirmPassword,
}) {
  try {
    const response = await API.post("/recruiter/signup", {
      firstName,
      lastName,
      companyName,
      ...(companyId ? { companyId } : {}),
      email,
      password,
      confirmPassword,
    });

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Recruiter signup failed:", err);
    return ApiResponseMessage.err(err);
  }
}

// Helper to extract user role from API response or JWT
function extractUserRole(responseData, token) {
  let role = responseData?.data?.user?.role || responseData?.data?.role;

  if (!role && token) {
    try {
      const parts = token.split(".");
      if (parts.length === 3) {
        const payload = JSON.parse(
          atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"))
        );
        role = payload?.role || payload?.userRole;
      }
    } catch {
      // Ignore decoding failure
    }
  }

  return role ? String(role).toLowerCase() : "";
}

// Login
async function recruiterLogin({ email, password }) {
  try {
    const response = await API.post("/auth/login", {
      email,
      password,
    });

    if (response.data?.data?.accessToken) {
      const token = response.data.data.accessToken;
      const detectedRole = extractUserRole(response.data, token);

      const isAllowedRecruiterRole =
        detectedRole === "" ||
        detectedRole === "recruiter" ||
        detectedRole === "employer" ||
        detectedRole === "company" ||
        detectedRole === "managed_hiring_recruiter" ||
        detectedRole === "managed_recruiter";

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
        const profileResponse = await PrivateApi.get("/recruiter/profile");

        if (profileResponse.data?.data) {
          const recruiter = profileResponse.data.data;
          recruiter.role = recruiter.role || detectedRole || "recruiter";

          // Store user data
          safeSetItem("user", JSON.stringify(recruiter));

          // Store recruiter info
          const recruiterEmail = recruiter.email || recruiter.corporateEmail || email || "";

          tokenStorage.setRecruiterSignupInfo?.(
            recruiter.firstName || "",
            recruiter.lastName || "",
            recruiterEmail,
            recruiter.companyName || ""
          );

          if (recruiter.uniqueId || recruiter.recruiterId) {
            tokenStorage.setRecruiterUniqueId?.(recruiter.uniqueId || recruiter.recruiterId);
          }

          const isManagedAccount = Boolean(
            recruiter.isManagedHiring ||
            recruiter.isManagedHiringHr ||
            recruiter.isAdminManaged ||
            recruiter.managedHiringHrId ||
            recruiter.portalMode === "managed_hiring" ||
            response.data?.data?.user?.isManagedHiring ||
            detectedRole === "managed_hiring_recruiter" ||
            detectedRole === "managed_recruiter" ||
            recruiterEmail === "recruiter@hireshala.com" ||
            recruiterEmail === "rishab@hireshala.com"
          );

          if (isManagedAccount) {
            safeSetItem("recruiterPortalMode", "managed_hiring");
            return ApiResponseMessage.success({
              ...response.data,
              isManagedHiring: true,
              portalMode: "managed_hiring",
            });
          }
        } else {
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
      } catch (profileErr) {
        clearAuthStorage();
        return ApiResponseMessage.err(profileErr);
      }
    }

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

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
    console.error("sendOtpHandler Error:", err);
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
    console.error("verifyOtpHandler Error:", error);
    return ApiResponseMessage.err(error);
  }
}

async function logoutHandler() {
  try {
    await PrivateApi.post("/auth/logout");
  } catch (error) {
    console.error("Logout API error:", error);
  } finally {
    clearAuthStorage();
  }
}

async function ForotPasswordHandler(email) {
  try {
    const response = await API.post("/auth/forgot-password", {
      email,
    });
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

async function changePasswordHandler(
  currentPassword,
  newPassword,
  confirmPassword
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
    const response = await API.patch("/auth/change-email", {
      newEmail,
    });
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

/**
 * Public directory of verified companies for the signup autocomplete.
 */
async function getCompanyDirectory(params = {}) {
  try {
    const response = await API.get("/companies/directory", { params });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

export {
  getCompanyDirectory,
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

export default recruiterSignup;
