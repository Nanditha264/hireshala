import { createManagedHiringRequest } from "../repositories/managed-hiring.repository.js";

import logger from "../../../config/logger.config.js";


export const submitManagedHiringRequestService = async (data) => {
  const requestData = {
    company: {
      name: data.companyName,
      contactPersonName: data.contactPersonName,
      designation: data.designation,
      workEmail: data.workEmail,
      phone: data.phoneNumber,
      website: data.companyWebsite,
      address: data.companyAddress,
      country: data.country,
    },

    hiring: {
      jobRole: data.jobRole,
      hiringType: data.hiringType,
      candidateType: data.candidateType,
      numberOfOpenings: data.numberOfOpenings,
      jobLocation: data.jobLocation,
      experienceRequired: data.experienceRequired,
      salaryRange: data.salaryRange,
      expectedTimeline: data.expectedHiringTimeline,
      jobDetails: data.hiringRequirement,
    },

    status: "NEW",
  };

  return createManagedHiringRequest(requestData);
};
