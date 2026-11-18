import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

async function createConsultationDetails(data) {
  try {
    const response = await PrivateApi.post(
      "/career-guidance/consultation-details",
      data,
    );

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}


async function getCareerGuidancePlans() {
  try {
    const response = await PrivateApi.get("/career-guidance/plans");
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function createPaymentOrder(consultationId, planId) {
  try {
    const response = await PrivateApi.post("/career-guidance/payment/order", {
      consultationId,
      planId,
    });

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}
async function verifyPayment(data) {
  try {
    const response = await PrivateApi.post(
      "/career-guidance/payment/verify",
      data,
    );

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function getBookingTimeline(consultationId) {
  try {
    const response = await PrivateApi.get(
      `/career-guidance/booking-timeline/${consultationId}`,
    );

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}
export {
  getCareerGuidancePlans,
  createConsultationDetails,
  createPaymentOrder,
  verifyPayment,
  getBookingTimeline,
};
