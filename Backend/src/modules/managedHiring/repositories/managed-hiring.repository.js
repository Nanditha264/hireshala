import ManagedHiringRequest from "../models/managed-hiring.model.js";

export const createManagedHiringRequest = async (requestData) => {
  return ManagedHiringRequest.create(requestData);
};
