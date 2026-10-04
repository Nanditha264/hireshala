import { safeSetItem } from "./storageHelper";
import { tokenStorage } from "./tokenStorage";
import ApiResponseMessage from "./apiResponseMessage";
import { HttpStatusCode } from "axios";
import API from "../api";
import { getPayload } from "./jwtservice";

const isValidToken = (token) => {
  if (typeof token !== "string" || token.length > 10000) {
    return false;
  }
  const jwtPattern = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
  return jwtPattern.test(token);
};

async function callRefreshTokenEndpoint() {
  try {
    return await API.post("/auth/refresh-token", {}, { withCredentials: true });
  } catch (postErr) {
    if (postErr.response?.status === 404 || postErr.response?.status === 405) {
      return await API.get("/auth/refresh-token", { withCredentials: true });
    }
    throw postErr;
  }
}

async function getToken() {
  try {
    const token = tokenStorage.getToken();
    const { valid, expired } = getPayload(token);

    if (valid && !expired) {
      return ApiResponseMessage.success({ token });
    }

    if (valid && expired) {
      const response = await callRefreshTokenEndpoint();

      const newToken =
        response.data?.data?.accessToken ||
        response.data?.accessToken ||
        response.data?.token ||
        response.data?.data?.token;

      if (!isValidToken(newToken)) {
        return ApiResponseMessage.err({
          status: HttpStatusCode.Unauthorized,
          message: "Invalid Token received from server",
          response: { data: { code: "INVALID_TOKEN" } },
        });
      }

      // Add the token in localstorage
      safeSetItem("token", newToken);
      return ApiResponseMessage.success({
        token: newToken,
      });
    }

    return ApiResponseMessage.err({
      status: HttpStatusCode.Unauthorized,
      message: "Invalid Token",
      response: { data: { code: "INVALID_TOKEN" } },
    });
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function refreshToken() {
  try {
    const response = await callRefreshTokenEndpoint();
    const newToken =
      response.data?.data?.accessToken ||
      response.data?.accessToken ||
      response.data?.token ||
      response.data?.data?.token;

    if (newToken && !isValidToken(newToken)) {
      return ApiResponseMessage.err({
        status: HttpStatusCode.Unauthorized,
        message: "Invalid Token received from server",
        response: { data: { code: "INVALID_TOKEN" } },
      });
    }
    if (newToken) {
      safeSetItem("token", newToken);
    }
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

export { getToken, refreshToken };
