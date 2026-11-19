import apiClient from "../../utils/privateApi";

/**
 * Get the payment quote for a managed/premium opportunity.
 */
export const getPremiumOpportunityQuote = async ({
  opportunityType,
  opportunityId,
}) => {
  return apiClient.get(
    "/managed-opportunities/payment/quote",
    {
      params: {
        opportunityType,
        opportunityId,
      },
    }
  );
};

/**
 * Create Razorpay order for a managed/premium opportunity.
 */
export const createPremiumOpportunityOrder = async ({
  opportunityType,
  opportunityId,
}) => {
  if (!opportunityType) {
    throw new Error(
      "Opportunity type is required."
    );
  }

  if (!opportunityId) {
    throw new Error(
      "Opportunity ID is required."
    );
  }

  return apiClient.post(
    "/managed-opportunities/payment/order",
    {
      opportunityType,
      opportunityId,
    }
  );
};

/**
 * Verify Razorpay payment for a managed/premium opportunity.
 */
export const verifyPremiumOpportunityPayment = async ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) => {
  if (
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature
  ) {
    throw new Error(
      "Incomplete Razorpay payment information."
    );
  }

  return apiClient.post(
    "/managed-opportunities/payment/verify",
    {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    }
  );
};