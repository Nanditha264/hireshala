
import { createSupportQueryService } from "../services/supportQuery.service.js";
import { createSupportQuerySchema } from "../validations/supportQuery.validation.js";

export const createSupportQuery = async (req, res, next) => {
  try {
    const supportQuery =
      await createSupportQueryService(req.body);

    return res.status(201).json({
      success: true,
      message: "Query submitted successfully",
      data: supportQuery,
    });
  } catch (error) {
    next(error);
  }
};