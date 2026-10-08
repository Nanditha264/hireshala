
import SupportQuery from "../models/supportQuery.model.js";

export const createSupportQueryService = async (payload) => {
  const supportQuery = await SupportQuery.create({
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    query: payload.query,
  });

  return supportQuery;
};