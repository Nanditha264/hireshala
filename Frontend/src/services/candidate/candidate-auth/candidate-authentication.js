import API from "../../../utils/api";
import PrivateApi from "../../../utils/privateApi";
import { tokenStorage } from "../../../utils/helper/tokenStorage";
import { safeSetItem, clearAuthStorage } from "../../../utils/helper/storageHelper";
import ApiResponseMessage from "../../../utils/helper/apiResponseMessage";

/**
 * Helper to fetch candidate profile percentage post-authentication
 * and attach it to the response object and local storage session.
 */


function getInitialPercentage(responseData) {
  return (
    responseData?.data?.user?.profileCompletionPercentage ??
    responseData?.data?.profileCompletionPercentage ??
    responseData?.profileCompletionPercentage
  );
}

async function fetchCandidateProfile() {
  const profileRes = await PrivateApi.get("/candidate/profile");
  return profileRes.data?.data || profileRes.data;
}

function getFetchedPercentage(profile) {
  return (
    profile?.profileCompletionPercentage ??
    profile?.completionPercentage ??
    profile?.percentage ??
    0
  );
}

function saveSignupInfo(profileObj) {
  if (!profileObj) return;
  const fName = profileObj.firstName || profileObj.first || "";
  const lName = profileObj.lastName || profileObj.last || "";
  const email = profileObj.email || "";
  if (fName || lName) {
    tokenStorage.setCandidateSignupInfo(fName, lName, email);
  }
}

function writePercentage(responseData, pct) {
  if (!responseData || typeof responseData !== "object") return;
  responseData.profileCompletionPercentage = pct;

  const data = responseData.data;
  if (!data || typeof data !== "object") return;
  data.profileCompletionPercentage = pct;

  if (data.user && typeof data.user === "object") {
    data.user.profileCompletionPercentage = pct;
  }
}

function syncStoredUser(profileObj, pct) {
  try {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;

    const userObj = JSON.parse(storedUser);
    userObj.profileCompletionPercentage = pct;

    const { firstName, lastName } = profileObj || {};
    if (firstName) userObj.firstName = firstName;
    if (lastName) userObj.lastName = lastName;
    if (firstName && lastName) {
      userObj.name = `${firstName} ${lastName}`.trim();
    }
    safeSetItem("user", JSON.stringify(userObj));
  } catch {
    // Ignore storage sync errors
  }
}

// no bugs
async function googleLoginHandler(tokenInput) {
  try {
    // Google authentication libraries don't always return the token in the same property name.
    const tokenVal =
      typeof tokenInput === "string"
        ? tokenInput
        : tokenInput?.id_token ||
          tokenInput?.credential ||
          tokenInput?.access_token ||
          tokenInput?.token ||
          "";
    // api call to backend sending as 'body'
    const response = await API.post("/auth/google", {
      token: tokenVal,
      idToken: tokenVal,
      credential: tokenVal,
      accessToken:
        typeof tokenInput === "object" ? tokenInput?.access_token : tokenVal,
    });
    if (response.data?.data?.accessToken) {
      const token = response.data.data.accessToken;
      const detectedRole = extractUserRole(response.data, token);

      const isAllowedCandidateRole =
        detectedRole === "" ||
        detectedRole === "candidate" ||
        detectedRole === "student" ||
        detectedRole === "user";

      const hasRecruiterFields =
        Boolean(response.data?.data?.user?.companyName) ||
        Boolean(response.data?.data?.companyName) ||
        Boolean(response.data?.user?.companyName) ||
        Boolean(response.data?.data?.user?.corporateEmail);

      if (!isAllowedCandidateRole || hasRecruiterFields) {
        clearAuthStorage();
        return ApiResponseMessage.err({
          response: {
            data: {
              message:
                "Access denied. Candidate login is only for candidate/student accounts. Recruiter and Admin users cannot log in here.",
            },
          },
        });
      }

      clearAuthStorage();
      tokenStorage.setToken(token);
      safeSetItem("userRole", detectedRole || "candidate");
      if (response.data?.data?.user) {
        const u = response.data.data.user;
        u.role = u.role || detectedRole || "candidate";
        safeSetItem("user", JSON.stringify(u));
        tokenStorage.setCandidateSignupInfo(
          u.firstName || u.name?.split(" ")[0] || "",
          u.lastName || u.name?.split(" ").slice(1).join(" ") || "",
          u.email || ""
        );
      }
      await attachProfilePercentage(response.data);
    }

    saveSignupInfo(profileObj);

    const numericPct = Number(pct) || 0;
    writePercentage(responseData, numericPct);
    syncStoredUser(profileObj, numericPct);
  } catch (err) {
    console.error("Error attaching candidate profile percentage during login:", err);
  }
}

export { candidateLogin, candidateSignup, googleLoginHandler };
