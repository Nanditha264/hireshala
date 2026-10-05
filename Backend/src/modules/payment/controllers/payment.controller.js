import paymentService from "../services/payment.service.js";

const createPaymentOrder = async (req, res) => {
  try {
    const { amount, currency, moduleType, referenceId } = req.body;
    const userId = req.user ? req.user.id : null;

    if (!amount || !moduleType || !referenceId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: amount, moduleType, and referenceId are required.",
      });
    }

    const order = await paymentService.createPaymentOrder({
      userId,
      amount,
      currency,
      moduleType,
      referenceId,
    });

    return res.status(201).json({
      success: true,
      message: "Payment order created successfully.",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const payment = await paymentService.verifyPayment(req.body);

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
      data: payment,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getDashboardStatistics = async (req, res) => {
  try {
    const statistics = await paymentService.getDashboardStatistics();

    return res.status(200).json({
      success: true,
      message: "Payment dashboard statistics fetched successfully.",
      data: statistics,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default {
  createPaymentOrder,
  verifyPayment,
  getDashboardStatistics,
};
