import Recruiter from "../models/recruiter.model.js";

export const recordDeletedOpportunity = async (recruiterId) =>
  Recruiter.updateOne(
    { _id: recruiterId },
    { $push: { deletedOpportunities: { deletedAt: new Date() } } },
  );

export const getDeletedOpportunitiesCount = (recruiter) =>
  Array.isArray(recruiter?.deletedOpportunities)
    ? recruiter.deletedOpportunities.length
    : 0;

export const getDeletedThisMonthCount = (recruiter, now = new Date()) => {
  if (!Array.isArray(recruiter?.deletedOpportunities)) return 0;
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return recruiter.deletedOpportunities.filter(({ deletedAt }) => {
    const date = new Date(deletedAt);
    return date >= start && date < end;
  }).length;
};
