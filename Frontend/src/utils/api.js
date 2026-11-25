import axios from "axios";
import { tokenStorage } from "./helper/tokenStorage";
import { handleApiError } from "./error/errorHandler";

//this file can only handle the public apis
const API = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:5000/api/v1",
  withCredentials: true,
});

API.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add response interceptor for consistent error handling
API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Use global error handler for all API errors
    handleApiError(error, {
      showToast: true,
      logError: true,
    });

    return Promise.reject(error);
  },
);

export default API;
