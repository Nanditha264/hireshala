import premiumManagementRepository from "../repositories/premium-management.repository.js";
import ApiError from "../../../../utils/apiError.util.js";
import { convertToCsv } from "../../reports/exporters/csv.exporter.js";

const PROGRAMS = Object.freeze({
  PREMIUM_INTERNSHIP: "PREMIUM_INTERNSHIP",
  CORPORATE_LAUNCHPAD: "CORPORATE_LAUNCHPAD",
  GENERAL: "GENERAL",
});

const getPremiumInternshipApplications = async ({
  page = 1,
  limit = 10,
  reviewStatus,
}) => {
  const { applications, total } =
    await premiumManagementRepository.findPremiumApplications({
      page,
      limit,
      reviewStatus,
    });

  return {
    applications,
    pagination: {
      page,
      limit,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getPremiumInternshipApplicationById = async (applicationId) => {
  const application =
    await premiumManagementRepository.findPremiumApplicationById(
      applicationId
    );

  if (!application) {
    throw new ApiError(
      404,
      "Submitted Premium Internship application not found."
    );
  }

  return application;
};

const reviewPremiumInternshipApplication = async (
  applicationId,
  reviewStatus
) => {
  const application =
    await premiumManagementRepository.updatePremiumApplicationReviewStatus(
      applicationId,
      reviewStatus
    );

  if (!application) {
    throw new ApiError(
      404,
      "Submitted Premium Internship application not found."
    );
  }

  return application;
};

const getEnquiryStats = async (program) => {
  return premiumManagementRepository.getEnquiryStats(program);
};

const getEnquiries = async (program, page = 1, limit = 10, filters = {}) => {
  const { enquiries, total } =
    await premiumManagementRepository.findEnquiries(program, {
      page,
      limit,
      ...filters,
    });

  return {
    enquiries,
    pagination: {
      page,
      limit,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getEnquiryById = async (program, enquiryId, programName) => {
  const enquiry =
    await premiumManagementRepository.findEnquiryById(
      program,
      enquiryId
    );

  if (!enquiry) {
    throw new ApiError(
      404,
      `${programName} Enquiry with ID ${enquiryId} not found.`
    );
  }

  return enquiry;
};

const updateEnquiryStatus = async (
  program,
  enquiryId,
  status,
  programName
) => {
  const enquiry =
    await premiumManagementRepository.updateEnquiryStatus(
      program,
      enquiryId,
      status
    );

  if (!enquiry) {
    throw new ApiError(
      404,
      `${programName} enquiry not found.`
    );
  }

  return enquiry;
};

const exportEnquiries = async (program) => {
  const enquiries =
    await premiumManagementRepository.findAllEnquiriesForExport(
      program
    );

  const columns = [
    {
      label: "Enquiry ID",
      value: (item) => item.enquiryId,
    },
    {
      label: "Full Name",
      value: (item) => item.fullName,
    },
    {
      label: "Email",
      value: (item) => item.email,
    },
    {
      label: "WhatsApp Number",
      value: (item) => item.whatsappNumber,
    },
    {
      label: "Support Subject",
      value: (item) => item.supportSubject,
    },
    {
      label: "Query Summary",
      value: (item) => item.querySummary,
    },
    {
      label: "Message Description",
      value: (item) => item.messageDescription,
    },
    {
      label: "Status",
      value: (item) => item.status || "PENDING",
    },
    {
      label: "Created At",
      value: (item) =>
        item.createdAt
          ? new Date(item.createdAt).toISOString()
          : "",
    },
  ];

  return convertToCsv(enquiries, columns);
};

/* Premium Internship */

const getPremiumInternshipEnquiryStats = async () => {
  return getEnquiryStats(PROGRAMS.PREMIUM_INTERNSHIP);
};

const getPremiumInternshipEnquiries = async (
  page = 1,
  limit = 10,
  filters = {}
) => {
  return getEnquiries(
    PROGRAMS.PREMIUM_INTERNSHIP,
    page,
    limit,
    filters
  );
};

const getPremiumInternshipEnquiryById = async (enquiryId) => {
  return getEnquiryById(
    PROGRAMS.PREMIUM_INTERNSHIP,
    enquiryId,
    "Premium Internship"
  );
};

const updatePremiumInternshipEnquiryStatus = async (
  enquiryId,
  status
) => {
  return updateEnquiryStatus(
    PROGRAMS.PREMIUM_INTERNSHIP,
    enquiryId,
    status,
    "Premium Internship"
  );
};

const exportPremiumInternshipEnquiries = async () => {
  return exportEnquiries(PROGRAMS.PREMIUM_INTERNSHIP);
};

/* Corporate Launchpad */

const getCorporateLaunchpadEnquiryStats = async () => {
  return getEnquiryStats(PROGRAMS.CORPORATE_LAUNCHPAD);
};

const getCorporateLaunchpadEnquiries = async (
  page = 1,
  limit = 10
) => {
  return getEnquiries(
    PROGRAMS.CORPORATE_LAUNCHPAD,
    page,
    limit
  );
};

const getCorporateLaunchpadEnquiryById = async (
  enquiryId
) => {
  return getEnquiryById(
    PROGRAMS.CORPORATE_LAUNCHPAD,
    enquiryId,
    "Corporate Launchpad"
  );
};

const updateCorporateLaunchpadEnquiryStatus = async (
  enquiryId,
  status
) => {
  return updateEnquiryStatus(
    PROGRAMS.CORPORATE_LAUNCHPAD,
    enquiryId,
    status,
    "Corporate Launchpad"
  );
};

const exportCorporateLaunchpadEnquiries = async () => {
  return exportEnquiries(PROGRAMS.CORPORATE_LAUNCHPAD);
};

/* Contact Us (Student Enquiries - GENERAL) */

const getContactUsEnquiryStats = async () => {
  return getEnquiryStats(PROGRAMS.GENERAL);
};

const getContactUsEnquiries = async (
  page = 1,
  limit = 10,
  filters = {}
) => {
  return getEnquiries(
    PROGRAMS.GENERAL,
    page,
    limit,
    filters
  );
};

const getContactUsEnquiryById = async (enquiryId) => {
  return getEnquiryById(
    PROGRAMS.GENERAL,
    enquiryId,
    "Contact Us"
  );
};

const updateContactUsEnquiryStatus = async (
  enquiryId,
  status
) => {
  return updateEnquiryStatus(
    PROGRAMS.GENERAL,
    enquiryId,
    status,
    "Contact Us"
  );
};

const exportContactUsEnquiries = async () => {
  return exportEnquiries(PROGRAMS.GENERAL);
};

export default {
  getPremiumInternshipApplications,
  getPremiumInternshipApplicationById,
  reviewPremiumInternshipApplication,
  getPremiumInternshipEnquiryStats,
  getPremiumInternshipEnquiries,
  getPremiumInternshipEnquiryById,
  updatePremiumInternshipEnquiryStatus,
  exportPremiumInternshipEnquiries,

  getCorporateLaunchpadEnquiryStats,
  getCorporateLaunchpadEnquiries,
  getCorporateLaunchpadEnquiryById,
  updateCorporateLaunchpadEnquiryStatus,
  exportCorporateLaunchpadEnquiries,

  getContactUsEnquiryStats,
  getContactUsEnquiries,
  getContactUsEnquiryById,
  updateContactUsEnquiryStatus,
  exportContactUsEnquiries,
};
