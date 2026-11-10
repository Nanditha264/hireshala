import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";
import {
  clearAuthStorage,
  safeSetItem,
} from "../../utils/helper/storageHelper";
import PrivateApi from "../../utils/privateApi";
import { tokenStorage } from "../../utils/helper/tokenStorage";
import {
  verifyManagedHiringHrLogin,
  createLocalManagedHiringJwt,
  isLocalManagedHiringSession,
} from "../../utils/helper/managedHiringAccounts";

async function recruiterSignup({
  firstName,
  lastName,
  companyName,
  email,
  password,
  confirmPassword,
}) {
  try {
    const response = await API.post("/recruiter/signup", {
      firstName,
      lastName,
      companyName,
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

// Helper to establish local Managed Hiring HR session
function activateLocalManagedHiringSession(hr) {
  const nameParts = String(hr.name || "HR Recruiter").trim().split(/\s+/);
  const firstName = nameParts[0] || "HR";
  const lastName = nameParts.slice(1).join(" ");
  const localToken = createLocalManagedHiringJwt(hr);

  clearAuthStorage();
  tokenStorage.setToken(localToken);
  safeSetItem("userRole", "recruiter");
  safeSetItem("recruiterPortalMode", "managed_hiring");
  safeSetItem("managedHiringLocalSession", "true");

  const hrUser = {
    _id: hr.id,
    id: hr.id,
    hrId: hr.hrId,
    uniqueId: hr.hrId,
    firstName,
    lastName,
    name: hr.name,
    email: hr.email,
    mobile: hr.mobile,
    role: "recruiter",
    designation: hr.role || "Managed Hiring HR",
    companyName: "HireShala Managed Hiring",
    isManagedHiring: true,
    jobPostingLimit: hr.jobPostingLimit,
    portalExpiry: hr.portalExpiry,
  };
  safeSetItem("user", JSON.stringify(hrUser));
  tokenStorage.setRecruiterSignupInfo?.(
    firstName,
    lastName,
    hr.email,
    "HireShala Managed Hiring"
  );
  if (hr.hrId) {
    tokenStorage.setRecruiterUniqueId?.(hr.hrId);
  }

  return ApiResponseMessage.success({
    isManagedHiring: true,
    portalMode: "managed_hiring",
    user: hrUser,
  });
}

// Login
async function recruiterLogin({ email, password }) {
  // 1. Check Admin-created / default Managed Hiring HR accounts
  const localHrCheck = verifyManagedHiringHrLogin(email, password);
  if (localHrCheck.matched && !localHrCheck.success) {
    return ApiResponseMessage.err({
      response: {
        data: {
          message: localHrCheck.message,
        },
      },
    });
  }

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

          if (
            localHrCheck.matched ||
            recruiter.isManagedHiring ||
            recruiter.portalMode === "managed_hiring" ||
            detectedRole === "managed_hiring_recruiter" ||
            detectedRole === "managed_recruiter"
          ) {
            safeSetItem("recruiterPortalMode", "managed_hiring");
            return ApiResponseMessage.success({
              ...response.data,
              isManagedHiring: true,
              portalMode: "managed_hiring",
            });
          }
        } else {
          if (localHrCheck.matched && localHrCheck.success) {
            return activateLocalManagedHiringSession(localHrCheck.hr);
          }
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
        if (localHrCheck.matched && localHrCheck.success) {
          return activateLocalManagedHiringSession(localHrCheck.hr);
        }
        clearAuthStorage();
        return ApiResponseMessage.err(profileErr);
      }
    }

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    if (localHrCheck.matched && localHrCheck.success) {
      return activateLocalManagedHiringSession(localHrCheck.hr);
    }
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
    if (!isLocalManagedHiringSession()) {
      await PrivateApi.post("/auth/logout");
    }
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

export default recruiterSignup;
