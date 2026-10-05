import ApiError from "../../../utils/apiError.util.js";
import { COMPENSATION_TYPES, OFFER_STATUSES } from "../models/offer.model.js";

export const getUserId = (user) => user?._id || user?.id;

export const ensureRecruiter = (user) => {
  const recruiterId = getUserId(user);

  if (!recruiterId) {
    throw new ApiError(401, "Unauthorized access.");
  }

  if (String(user?.role || "").toLowerCase() !== "recruiter") {
    throw new ApiError(403, "Only recruiters can access offers.");
  }

  return recruiterId;
};

export const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 10);
};

export const formatCurrency = (amount, type) => {
  const numericAmount = Number(amount);
  const safeAmount = Number.isFinite(numericAmount) ? numericAmount : 0;
  const formatted = safeAmount.toLocaleString("en-IN");

  return type === COMPENSATION_TYPES.MONTHLY
    ? `${"\u20B9"}${formatted} per month`
    : `${"\u20B9"}${formatted} LPA`;
};

export const normalizeStatus = (status) => {
  if (!status) return undefined;

  const normalized = String(status).trim().replace(/[\s-]+/g, "_").toUpperCase();
  const aliases = {
    ONHOLD: OFFER_STATUSES.ON_HOLD,
  };

  return aliases[normalized] || normalized;
};

export const normalizeOffer = (offer) => {
  if (!offer) return offer;

  return {
    ...offer,
    displayCompensation: formatCurrency(offer.compensation, offer.compensationType),
    targetDoj: formatDate(offer.targetDoj),
  };
};
