import API from "../../../utils/api";
import PrivateApi from "../../../utils/privateApi";
import { tokenStorage } from "../../../utils/helper/tokenStorage";
import { safeSetItem, clearAuthStorage } from "../../../utils/helper/storageHelper";
import ApiResponseMessage from "../../../utils/helper/apiResponseMessage";

/**
 * Helper to fetch candidate profile percentage post-authentication
 * and attach it to the response object and local storage session.
 */
async function attachProfilePercentage(responseData) {
  try {
    let pct =
      responseData?.data?.user?.profileCompletionPercentage ??
      responseData?.data?.profileCompletionPercentage ??
      responseData?.profileCompletionPercentage;

    let profileObj = responseData?.data?.user || responseData?.data || responseData;

    if (pct === undefined || pct === null) {
      const profileRes = await PrivateApi.get("/candidate/profile");
      const fetchedObj = profileRes.data?.data || profileRes.data;
      if (fetchedObj) {
        profileObj = fetchedObj;
      }
      pct =
        fetchedObj?.profileCompletionPercentage ??
        fetchedObj?.completionPercentage ??
        fetchedObj?.percentage ??
        0;
    }

    if (profileObj) {
      const fName = profileObj.firstName || profileObj.first || "";
      const lName = profileObj.lastName || profileObj.last || "";
      const email = profileObj.email || "";
      if (fName || lName) {
        tokenStorage.setCandidateSignupInfo(fName, lName, email);
      }
    }

    const numericPct = Number(pct) || 0;
    if (responseData && typeof responseData === "object") {
      responseData.profileCompletionPercentage = numericPct;
      if (responseData.data && typeof responseData.data === "object") {
        responseData.data.profileCompletionPercentage = numericPct;
        if (responseData.data.user && typeof responseData.data.user === "object") {
          responseData.data.user.profileCompletionPercentage = numericPct;
        }
      }
    }

    // Keep stored user session in sync with calculated completion percentage and name
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userObj = JSON.parse(storedUser);
        userObj.profileCompletionPercentage = numericPct;
        if (profileObj?.firstName) userObj.firstName = profileObj.firstName;
        if (profileObj?.lastName) userObj.lastName = profileObj.lastName;
        if (profileObj?.firstName && profileObj?.lastName) {
          userObj.name = `${profileObj.firstName} ${profileObj.lastName}`.trim();
        }
        safeSetItem("user", JSON.stringify(userObj));
      }
    } catch (stErr) {
      // Ignore storage sync errors
    }

  } catch (err) {
    console.error("Error attaching candidate profile percentage during login:", err);
  }
}

async function candidateSignup({
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
}) {
  try {
    const response = await API.post("/candidate/signup", {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    });
    // Signup does not return token - user must verify email via OTP first
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function candidateLogin({ email, password }) {
  try {
    const response = await API.post("/auth/login", {
      email,
      password,
    });
    if (response.data?.data?.accessToken) {
      clearAuthStorage();
      tokenStorage.setToken(response.data.data.accessToken);
      safeSetItem("userRole", "candidate");
      if (response.data?.data?.user) {
        const u = response.data.data.user;
        u.role = u.role || "candidate";
        safeSetItem("user", JSON.stringify(u));
        tokenStorage.setCandidateSignupInfo(
          u.firstName || u.name?.split(" ")[0] || "",
          u.lastName || u.name?.split(" ").slice(1).join(" ") || "",
          u.email || email || ""
        );
      }
      await attachProfilePercentage(response.data);
    }
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function googleLoginHandler(tokenInput) {
  try {
    const tokenVal =
      typeof tokenInput === "string"
        ? tokenInput
        : tokenInput?.id_token ||
          tokenInput?.credential ||
          tokenInput?.access_token ||
          tokenInput?.token ||
          "";

    const response = await API.post("/auth/google", {
      token: tokenVal,
      idToken: tokenVal,
      credential: tokenVal,
      accessToken:
        typeof tokenInput === "object" ? tokenInput?.access_token : tokenVal,
    });
    if (response.data?.data?.accessToken) {
      clearAuthStorage();
      tokenStorage.setToken(response.data.data.accessToken);
      safeSetItem("userRole", "candidate");
      if (response.data?.data?.user) {
        const u = response.data.data.user;
        u.role = u.role || "candidate";
        safeSetItem("user", JSON.stringify(u));
        tokenStorage.setCandidateSignupInfo(
          u.firstName || u.name?.split(" ")[0] || "",
          u.lastName || u.name?.split(" ").slice(1).join(" ") || "",
          u.email || ""
        );
      }
      await attachProfilePercentage(response.data);
    }
    return ApiResponseMessage.success(response.data);
  } catch (er) {
    return ApiResponseMessage.err(er);
  }
}

export { candidateLogin, candidateSignup, googleLoginHandler };
