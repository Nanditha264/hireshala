import { jwtDecode } from "jwt-decode";

function validateToken(token) {
  if (!token) {
    return {
      valid: false,
      expired: false,
    };
  }
  try {
    const payload = jwtDecode(token);
    return {
      valid: true,
      expired: Boolean(payload.exp && payload.exp * 1000 < Date.now()),
    };
  } catch {
    return {
      valid: false,
      expired: false,
    };
  }
}

function getPayload(token) {
  try {
    const payload = jwtDecode(token);

    return {
      valid: true,
      expired: Boolean(payload.exp && payload.exp * 1000 < Date.now()),
      payload,
    };
  } catch {
    return {
      valid: false,
      expired: false,
      payload: null,
    };
  }
}

export { validateToken, getPayload };
