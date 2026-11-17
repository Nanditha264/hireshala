
import API from "../utils/api";
import PrivateApi from "../utils/privateApi";

// Public endpoint used by the homepage.
export const getPublicProgramPricing = async () => {
  const response = await API.get("/premium/program-pricing");
  return response.data?.data || [];
};

// Admin-only endpoint used by Pricing Management.
export const getAdminPricingModels = async () => {
  const response = await PrivateApi.get(
    "/admin/content-management/pricing-models"
  );

  return response.data?.data || [];
};

// Update an existing pricing record.
// This updates the MongoDB document; it does not create or replace it.
export const updateAdminPricingModel = async (pricingId, payload) => {
  const response = await PrivateApi.patch(
    `/admin/content-management/pricing-models/${pricingId}`,
    payload
  );

  return response.data?.data;
};
