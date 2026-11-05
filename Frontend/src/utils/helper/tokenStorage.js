import { jwtDecode } from "jwt-decode";

const isValidToken = (token) => {
  if (typeof token !== "string") {
    return false;
  }
  const jwtPattern = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
  return jwtPattern.test(token) && token.length < 10000;
};

const tokenStorage = {
  setToken: (token) => {
    console.log(
      "🔑 [TOKEN STORAGE] setToken called with token:",
      token ? "present" : "missing",
    );
    console.log("🔍 [TOKEN STORAGE] Token length:", token?.length);
    console.log("🔍 [TOKEN STORAGE] Token valid:", isValidToken(token));

    if (token && isValidToken(token)) {
      try {
        localStorage.setItem("token", token);
        console.log(
          "✅ [TOKEN STORAGE] Token stored successfully in localStorage",
        );
        console.log(
          "✅ [TOKEN STORAGE] Verification - Token in storage:",
          localStorage.getItem("token") ? "YES" : "NO",
        );
      } catch (err) {
        console.error("❌ [TOKEN STORAGE] Failed to store token:", err);
      }
    } else if (token) {
      console.warn("⚠️ [TOKEN STORAGE] Invalid token format - not storing");
    } else {
      console.warn("⚠️ [TOKEN STORAGE] No token provided");
    }
  },

  getPayload: (token) => {
    try {
      const payload = jwtDecode(token);
      return {
        valid: true,
        expired: Boolean(payload.exp && payload.exp * 1000 < Date.now()),
        payload,
      };
    } catch (error) {
      return {
        valid: false,
        expired: false,
        payload: null,
      };
    }
  },

  getToken: () => {
    return localStorage.getItem("token");
  },

  removeToken: () => {
    try {
      localStorage.removeItem("token");
      // Also clear the token expired flag when removing token
      sessionStorage.removeItem("tokenExpiredFlag");
    } catch (err) {
      console.error("Failed to remove token:", err);
    }
  },

  hasToken: () => {
    return !!localStorage.getItem("token");
  },

  userData: () => {
    return localStorage.getItem("user");
  },

  // Store candidate firstName from API response
  setCandidateFirstName: (firstName) => {
    try {
      if (firstName && typeof firstName === "string") {
        localStorage.setItem("candidate-firstName", firstName);
      }
    } catch (err) {
      console.error("Failed to store candidate firstName:", err);
    }
  },

  // Get candidate firstName from localStorage
  getCandidateFirstName: () => {
    try {
      const signupInfo = localStorage.getItem("candidate-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.firstName) return parsed.firstName;
      }
      const firstName = localStorage.getItem("candidate-firstName");
      if (firstName) return firstName;

      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        if (parsedUser.firstName) return parsedUser.firstName;
        if (parsedUser.name) return parsedUser.name.split(" ")[0];
      }

      const token = localStorage.getItem("token");
      if (token) {
        const { payload } = tokenStorage.getPayload(token);
        if (payload) {
          if (payload.firstName) return payload.firstName;
          if (payload.name) return payload.name.split(" ")[0];
        }
      }

      return "";
    } catch (err) {
      console.error("Failed to get candidate firstName:", err);
      return "";
    }
  },

  // Store candidate lastName from API response
  setCandidateLastName: (lastName) => {
    try {
      if (lastName && typeof lastName === "string") {
        localStorage.setItem("candidate-lastName", lastName);
      }
    } catch (err) {
      console.error("Failed to store candidate lastName:", err);
    }
  },

  // Get candidate lastName from localStorage
  getCandidateLastName: () => {
    try {
      const signupInfo = localStorage.getItem("candidate-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.lastName) return parsed.lastName;
      }
      const lastName = localStorage.getItem("candidate-lastName");
      if (lastName) return lastName;

      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        if (parsedUser.lastName) return parsedUser.lastName;
        if (parsedUser.name)
          return parsedUser.name.split(" ").slice(1).join(" ");
      }

      const token = localStorage.getItem("token");
      if (token) {
        const { payload } = tokenStorage.getPayload(token);
        if (payload) {
          if (payload.lastName) return payload.lastName;
          if (payload.name) return payload.name.split(" ").slice(1).join(" ");
        }
      }

      return "";
    } catch (err) {
      console.error("Failed to get candidate lastName:", err);
      return "";
    }
  },

  // Store candidate signup info (firstName, lastName and email)
  setCandidateSignupInfo: (firstName, lastName, email) => {
    try {
      const signupInfo = {
        firstName: firstName || "",
        lastName: lastName || "",
        email: email || "",
      };
      localStorage.setItem("candidate-signup-info", JSON.stringify(signupInfo));
      // Also store firstName separately for Header
      if (firstName) {
        localStorage.setItem("candidate-firstName", firstName);
      }
      // Store lastName separately if needed
      if (lastName) {
        localStorage.setItem("candidate-lastName", lastName);
      }
    } catch (err) {
      console.error("Failed to store candidate signup info:", err);
    }
  },

  // Get candidate signup info from localStorage
  getCandidateSignupInfo: () => {
    try {
      const signupInfo = localStorage.getItem("candidate-signup-info");
      if (signupInfo) {
        return JSON.parse(signupInfo);
      }
      return { firstName: "", lastName: "", email: "" };
    } catch (err) {
      console.error("Failed to get candidate signup info:", err);
      return { firstName: "", lastName: "", email: "" };
    }
  },

  // Get candidate email from localStorage
  getCandidateEmail: () => {
    try {
      const signupInfo = localStorage.getItem("candidate-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.email) return parsed.email;
      }
      const user = localStorage.getItem("user");
      if (user) {
        const parsed = JSON.parse(user);
        if (parsed.email) return parsed.email;
      }
      const token = localStorage.getItem("token");
      if (token) {
        const { payload } = tokenStorage.getPayload(token);
        if (payload && payload.email) return payload.email;
      }
      return "";
    } catch (err) {
      console.error("Failed to get candidate email:", err);
      return "";
    }
  },

  getUserName: () => {
    try {
      const first = tokenStorage.getCandidateFirstName();
      const last = tokenStorage.getCandidateLastName();
      if (first) {
        return `${first} ${last}`.trim();
      }
      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        if (parsedUser.name) return parsedUser.name;
        if (parsedUser.firstName)
          return `${parsedUser.firstName} ${parsedUser.lastName || ""}`.trim();
      }
      return "";
    } catch (err) {
      console.error("Failed to get user name:", err);
      return "";
    }
  },

  getUserEmail: () => {
    try {
      return tokenStorage.getCandidateEmail();
    } catch (err) {
      console.error("Failed to get user email:", err);
      return "";
    }
  },

  // Store candidate uniqueId
  setCandidateUniqueId: (uniqueId) => {
    try {
      if (uniqueId && typeof uniqueId === "string") {
        localStorage.setItem("candidate-unique-id", uniqueId.trim());
      }
    } catch (err) {
      console.error("Failed to store candidate uniqueId:", err);
    }
  },

  // Get candidate uniqueId from storage or user object with fallback
  getCandidateUniqueId: () => {
    try {
      const explicit = localStorage.getItem("candidate-unique-id");
      if (explicit) return explicit;

      const user = localStorage.getItem("user");
      if (user) {
        const parsed = JSON.parse(user);
        if (parsed.uniqueId) return parsed.uniqueId;
        if (parsed.studentId) return parsed.studentId;
        if (parsed.candidateId) return parsed.candidateId;
        if (parsed.id || parsed._id) {
          const rawId = String(parsed.id || parsed._id);
          return `HRS${rawId.slice(-5).toUpperCase()}`;
        }
      }

      const signupInfo = localStorage.getItem("candidate-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.uniqueId) return parsed.uniqueId;
      }

      const token = localStorage.getItem("token");
      if (token) {
        const { payload } = tokenStorage.getPayload(token);
        if (payload?.uniqueId) return payload.uniqueId;
        if (payload?.sub || payload?.id) {
          const rawId = String(payload.sub || payload.id);
          return `HRS${rawId.slice(-5).toUpperCase()}`;
        }
      }

      return "HRS00123";
    } catch (err) {
      console.error("Failed to get candidate uniqueId:", err);
      return "HRS00123";
    }
  },

  // ========== RECRUITER METHODS ==========

  // Store recruiter signup info (firstName, lastName, email, and companyName)
  setRecruiterSignupInfo: (firstName, lastName, email, companyName) => {
    try {
      const signupInfo = {
        firstName: firstName || "",
        lastName: lastName || "",
        email: email || "",
        companyName: companyName || "",
      };
      localStorage.setItem("recruiter-signup-info", JSON.stringify(signupInfo));
      if (companyName) {
        localStorage.setItem("recruiterSelectedCompany", companyName);
        localStorage.setItem("recruiter-company", companyName);
      }
      console.log(
        "✅ [TOKEN STORAGE] Recruiter signup info stored:",
        signupInfo,
      );
    } catch (err) {
      console.error("Failed to store recruiter signup info:", err);
    }
  },

  // Get recruiter signup info from localStorage
  getRecruiterSignupInfo: () => {
    try {
      const signupInfo = localStorage.getItem("recruiter-signup-info");
      if (signupInfo) {
        return JSON.parse(signupInfo);
      }
      const selectedCompany =
        localStorage.getItem("recruiterSelectedCompany") ||
        localStorage.getItem("recruiter-company") ||
        "";
      return { firstName: "", lastName: "", email: "", companyName: selectedCompany };
    } catch (err) {
      console.error("Failed to get recruiter signup info:", err);
      return { firstName: "", lastName: "", email: "", companyName: "" };
    }
  },

  // Get recruiter first name
  getRecruiterFirstName: () => {
    try {
      const signupInfo = localStorage.getItem("recruiter-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.firstName) return parsed.firstName;
      }
      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        if (parsedUser.firstName) return parsedUser.firstName;
        if (parsedUser.name) return parsedUser.name.split(" ")[0];
      }
      return "";
    } catch (err) {
      console.error("Failed to get recruiter firstName:", err);
      return "";
    }
  },

  // Get recruiter last name
  getRecruiterLastName: () => {
    try {
      const signupInfo = localStorage.getItem("recruiter-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.lastName) return parsed.lastName;
      }
      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        if (parsedUser.lastName) return parsedUser.lastName;
        if (parsedUser.name)
          return parsedUser.name.split(" ").slice(1).join(" ");
      }
      return "";
    } catch (err) {
      console.error("Failed to get recruiter lastName:", err);
      return "";
    }
  },

  // Get recruiter company name
  getRecruiterCompanyName: () => {
    try {
      const direct =
        localStorage.getItem("recruiterSelectedCompany") ||
        localStorage.getItem("recruiter-company");
      if (direct) return direct;

      const signupInfo = localStorage.getItem("recruiter-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.companyName) return parsed.companyName;
      }
      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        if (parsedUser.companyName) return parsedUser.companyName;
        if (parsedUser.organizationName) return parsedUser.organizationName;
      }
      return "";
    } catch (err) {
      console.error("Failed to get recruiter companyName:", err);
      return "";
    }
  },

  // Clear recruiter signup info after successful verification
  clearRecruiterSignupInfo: () => {
    try {
      localStorage.removeItem("recruiter-signup-info");
      console.log("✅ [TOKEN STORAGE] Recruiter signup info cleared");
    } catch (err) {
      console.error("Failed to clear recruiter signup info:", err);
    }
  },

  // Store recruiter uniqueId
  setRecruiterUniqueId: (uniqueId) => {
    try {
      if (uniqueId && typeof uniqueId === "string") {
        localStorage.setItem("recruiter-unique-id", uniqueId.trim());
      }
    } catch (err) {
      console.error("Failed to store recruiter uniqueId:", err);
    }
  },

  // Get recruiter uniqueId from storage or user object with fallback
  getRecruiterUniqueId: () => {
    try {
      const explicit = localStorage.getItem("recruiter-unique-id");
      if (explicit) return explicit;

      const user = localStorage.getItem("user");
      if (user) {
        const parsed = JSON.parse(user);
        if (parsed.uniqueId) return parsed.uniqueId;
        if (parsed.recruiterId) return parsed.recruiterId;
        if (parsed.id || parsed._id) {
          const rawId = String(parsed.id || parsed._id);
          return `HSR-${rawId.slice(-3).toUpperCase()}`;
        }
      }

      const signupInfo = localStorage.getItem("recruiter-signup-info");
      if (signupInfo) {
        const parsed = JSON.parse(signupInfo);
        if (parsed.uniqueId) return parsed.uniqueId;
      }

      const token = localStorage.getItem("token");
      if (token) {
        const { payload } = tokenStorage.getPayload(token);
        if (payload?.uniqueId) return payload.uniqueId;
        if (payload?.sub || payload?.id) {
          const rawId = String(payload.sub || payload.id);
          return `HSR-${rawId.slice(-3).toUpperCase()}`;
        }
      }

      return "HSR-001";
    } catch (err) {
      console.error("Failed to get recruiter uniqueId:", err);
      return "HSR-001";
    }
  },
};

export { tokenStorage };
