import mongoose from "mongoose";
import ApiError from "../../../utils/apiError.util.js";
import logger from "../../../config/logger.config.js";

import { COMPANY_VERIFICATION_STATUS } from "../models/company.model.js";

import {
  /* ------------------------------------------------------------------------ */
  /* Recruiter / Public Repository Functions                                  */
  /* ------------------------------------------------------------------------ */

  createCompany,
  findCompanyById,
  findCompanyByRecruiterId,
  updateCompany,
  deleteCompany,
  getAllCompanyLogos,
  getHomepageLogos,
  updateCompanyHomepageVisibility,

  /* ------------------------------------------------------------------------ */
  /* Admin Repository Functions                                                */
  /* ------------------------------------------------------------------------ */
  getAdminCompanies,
  getAdminCompaniesCount,
  getAdminCompanyStats,
  createAdminCompany,
  importCompanies,
  getCompaniesForExport,
} from "../repositories/company.repository.js";

/* ========================================================================== */
/*                              HELPER FUNCTIONS                              */
/* ========================================================================== */

/* -------------------------------------------------------------------------- */
/* Get Company Or Throw                                                       */
/* -------------------------------------------------------------------------- */

/*
 * Company ID se company fetch karta hai.
 *
 * Agar company nahi milti:
 *
 * 404 - Company not found
 *
 * Ye helper multiple services mein use hoga.
 */
const getCompanyOrThrow = async (companyId) => {
  const company = await findCompanyById(companyId);

  if (!company) {
    throw new ApiError(404, "Company not found.");
  }

  return company;
};

/* -------------------------------------------------------------------------- */
/* Validate Company Owner                                                     */
/* -------------------------------------------------------------------------- */

/*
 * Check karta hai ki company current recruiter ki hi hai.
 *
 * Ownership:
 *
 * Company.createdBy
 *        =
 * Recruiter ID
 *
 * Same organizationName / officialEmail different recruiters
 * use kar sakte hain.
 *
 * Isliye ownership company ke createdBy se decide hogi.
 */
const validateCompanyOwner = (company, recruiterId) => {
  if (
    !company.createdBy ||
    company.createdBy.toString() !== recruiterId.toString() ||
    company.createdByModel !== "Recruiter"
  ) {
    throw new ApiError(403, "You are not authorized to access this company.");
  }
};

/* ========================================================================== */
/*                           RECRUITER COMPANY APIs                            */
/* ========================================================================== */

/* -------------------------------------------------------------------------- */
/* Create Company                                                             */
/* -------------------------------------------------------------------------- */

/*
 * Recruiter company create karega.
 *
 * Rule:
 *
 * Ek recruiter sirf ONE company create kar sakta hai.
 *
 * Important:
 *
 * Same organizationName / officialEmail
 * different recruiters use kar sakte hain.
 *
 * Example:
 *
 * Recruiter A → Google → Company Document A
 * Recruiter B → Google → Company Document B
 *
 * Dono allowed hain.
 */
export const createCompanyService = async (companyData, recruiterId) => {
  try {
    const recruiterCompany = await findCompanyByRecruiterId(recruiterId);

    if (recruiterCompany) {
      return await updateCompany(recruiterCompany._id, companyData);
    }

    let effectiveRecruiterId = recruiterId;
    try {
      const Recruiter = (await import("../../recruiter/models/recruiter.model.js")).default;
      const rec = await Recruiter.findOne({
        $or: [
          { userId: recruiterId },
          { _id: (await import("mongoose")).default.Types.ObjectId.isValid(recruiterId) ? recruiterId : null },
        ],
      }).select("_id");
      if (rec) effectiveRecruiterId = rec._id;
    } catch {}

    return await createCompany({
      ...companyData,

      createdBy: effectiveRecruiterId,
      createdByModel: "Recruiter",
    });
  } catch (error) {
    logger.error("Failed to create company", {
      message: error.message,
    });

    throw error;
  }
};

export const getMyCompanyService = async (recruiterId) => {
  return await findCompanyByRecruiterId(recruiterId);
};

/* -------------------------------------------------------------------------- */
/* Get Company By ID                                                          */
/* -------------------------------------------------------------------------- */

/*
 * Recruiter apni company fetch karega.
 *
 * Pehle company existence check.
 * Uske baad ownership check.
 */
export const getCompanyByIdService = async (companyId, recruiterId) => {
  try {
    const company = await getCompanyOrThrow(companyId);

    validateCompanyOwner(company, recruiterId);

    return company;
  } catch (error) {
    logger.error("Failed to fetch company", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* Update Company                                                             */
/* -------------------------------------------------------------------------- */

/*
 * Recruiter sirf apni company update kar sakta hai.
 */
export const updateCompanyService = async (
  companyId,
  recruiterId,
  updateData,
) => {
  try {
    /*
     * Company exist karti hai ya nahi.
     */
    const company = await getCompanyOrThrow(companyId);

    /*
     * Company current recruiter ki hai ya nahi.
     */
    validateCompanyOwner(company, recruiterId);

    /*
     * Ownership verify hone ke baad update.
     */
    return await updateCompany(companyId, updateData);
  } catch (error) {
    logger.error("Failed to update company", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* Upload Company Logo                                                        */
/* -------------------------------------------------------------------------- */

/*
 * Recruiter apni company ka logo update karega.
 *
 * Logo upload / Cloudinary handling controller ya
 * upload middleware side se hogi.
 *
 * Service ko final logo URL milega.
 */
export const uploadCompanyLogoService = async (
  companyId,
  recruiterId,
  logoUrl,
) => {
  try {
    const company = await getCompanyOrThrow(companyId);

    validateCompanyOwner(company, recruiterId);

    return await updateCompany(companyId, {
      logo: logoUrl,
    });
  } catch (error) {
    logger.error("Failed to upload company logo", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* Verify Company                                                             */
/* -------------------------------------------------------------------------- */

/*
 * Admin company verify karega.
 *
 * Yahan recruiter ownership validation nahi lagega,
 * kyunki verification Admin ka kaam hai.
 *
 * Admin middleware route level par handle karega.
 */
export const verifyCompanyService = async (companyId) => {
  try {
    /*
     * Company exist karti hai ya nahi.
     */
    await getCompanyOrThrow(companyId);

    /*
     * Company ko VERIFIED mark kar rahe hain.
     */
    return await updateCompany(companyId, {
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
    });
  } catch (error) {
    logger.error("Failed to verify company", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* Delete Company                                                             */
/* -------------------------------------------------------------------------- */

/*
 * Recruiter sirf apni company delete kar sakta hai.
 */
export const deleteCompanyService = async (companyId, recruiterId) => {
  try {
    const company = await getCompanyOrThrow(companyId);

    /*
     * Ownership verify.
     */
    validateCompanyOwner(company, recruiterId);

    /*
     * Company delete.
     */
    await deleteCompany(companyId);

    return {
      message: "Company deleted successfully.",
    };
  } catch (error) {
    logger.error("Failed to delete company", {
      message: error.message,
    });

    throw error;
  }
};

/* ========================================================================== */
/*                           PUBLIC COMPANY APIs                               */
/* ========================================================================== */

/* -------------------------------------------------------------------------- */
/* Get All Verified Company Logos                                             */
/* -------------------------------------------------------------------------- */

/*
 * Landing page ke liye verified companies ke logos.
 *
 * Sirf VERIFIED companies return hongi.
 *
 * Ye public API hai.
 * Isliye recruiter ownership check nahi lagega.
 */
export const getAllCompanyLogosService = async () => {
  try {
    return await getAllCompanyLogos();
  } catch (error) {
    logger.error("Failed to fetch company logos", {
      message: error.message,
    });

    throw error;
  }
};

/*
 * Public Homepage logos API.
 * Returns only companies marked as showOnWebsite: true with valid logos.
 */
export const getHomepageLogosService = async () => {
  try {
    return await getHomepageLogos();
  } catch (error) {
    logger.error("Failed to fetch homepage company logos", {
      message: error.message,
    });

    throw error;
  }
};

/*
 * Admin Homepage Visibility update service.
 * Updates showOnWebsite boolean flag for a company.
 */
export const updateCompanyHomepageVisibilityService = async (
  companyId,
  showOnWebsite,
) => {
  try {
    await getCompanyOrThrow(companyId);

    const updatedCompany = await updateCompanyHomepageVisibility(
      companyId,
      showOnWebsite,
    );

    return updatedCompany;
  } catch (error) {
    logger.error("Failed to update company homepage visibility", {
      companyId,
      showOnWebsite,
      message: error.message,
    });

    throw error;
  }
};

/* ========================================================================== */
/*                           ADMIN COMPANY APIs                               */
/* ========================================================================== */

/* -------------------------------------------------------------------------- */
/* 1. Get Admin Companies                                                    */
/* -------------------------------------------------------------------------- */

/*
 * Admin Industry Partners Dashboard ki main GET API.
 *
 * ONE API response mein:
 *
 * 1. Stats
 * 2. Companies table
 * 3. Pagination
 *
 * sab jayega.
 *
 * Example response:
 *
 * {
 *   stats: {...},
 *   companies: [...],
 *   pagination: {...}
 * }
 */
export const getAdminCompaniesService = async (filters = {}) => {
  try {
    const { page = 1, limit = 10, search, verificationStatus } = filters;

    /*
     * Teen database operations parallel mein chalengi:
     *
     * 1. Companies table
     * 2. Total companies
     * 3. Dashboard stats
     */
    const [companies, total, stats] = await Promise.all([
      getAdminCompanies({
        page,
        limit,
        search,
        verificationStatus,
      }),

      getAdminCompaniesCount({
        search,
        verificationStatus,
      }),

      getAdminCompanyStats(),
    ]);

    /*
     * Frontend ko complete dashboard response.
     */
    return {
      stats,

      companies,

      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    logger.error("Failed to fetch admin companies", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* 2. Admin Add Company                                                       */
/* -------------------------------------------------------------------------- */

/*
 * Admin Dashboard:
 *
 * Industry Partners
 *       ↓
 * Add Company
 *       ↓
 * Company Form
 *       ↓
 * POST /companies/admin
 *
 * Admin-created company:
 *
 * createdBy      = adminId
 * createdByModel = "Admin"
 *
 * IMPORTANT:
 *
 * Official email unique nahi hai.
 * Same email se multiple company documents possible hain.
 */
export const createAdminCompanyService = async (companyData, adminId) => {
  try {
    let initialVerificationStatus =
      companyData.verificationStatus || COMPANY_VERIFICATION_STATUS.PENDING;

    // Check if company is being assigned to the Premium / Managed Recruiter
    if (companyData.recruiterId) {
      const Recruiter = mongoose.model("Recruiter");
      const recruiter = await Recruiter.findById(companyData.recruiterId)
        .populate("userId", "email")
        .select("isAdminManaged personalEmail userId");

      const isManagedAccount =
        recruiter?.isAdminManaged === true ||
        recruiter?.userId?.email === "recruiter@hireshala.com" ||
        recruiter?.personalEmail === "recruiter@hireshala.com";

      // ONLY auto-verify for the designated managed/premium recruiter account
      if (isManagedAccount) {
        initialVerificationStatus = COMPANY_VERIFICATION_STATUS.VERIFIED;
      }
    }

    /*
     * Admin company create kar raha hai.
     *
     * Isliye creator Admin hoga.
     */
    return await createAdminCompany({
      ...companyData,

      createdBy: adminId,
      createdByModel: "Admin",
      recruiterId: companyData.recruiterId || null,

      /*
       * Managed recruiter gets VERIFIED; all other companies remain PENDING.
       */
      verificationStatus: initialVerificationStatus,
    });
  } catch (error) {
    logger.error("Failed to create company by admin", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* 3. Import Companies                                                        */
/* -------------------------------------------------------------------------- */

/*
 * Admin CSV / Excel file upload karega.
 *
 * File parsing controller / upload utility karegi.
 *
 * Service ko parsed companies array milega:
 *
 * [
 *   {
 *     organizationName: "...",
 *     industry: "...",
 *     officialEmail: "..."
 *   },
 *   ...
 * ]
 *
 * Service creator information add karke
 * repository ko bulk data dega.
 */
export const importCompaniesService = async (companiesData, adminId) => {
  try {
    /*
     * Empty import file allowed nahi.
     */
    if (!Array.isArray(companiesData) || companiesData.length === 0) {
      throw new ApiError(400, "No companies found in import file.");
    }

    /*
     * Har imported company mein
     * Admin creator information add.
     */
    const formattedCompanies = companiesData.map((company) => ({
      ...company,

      createdBy: adminId,
      createdByModel: "Admin",

      /*
       * Status nahi diya to PENDING.
       */
      verificationStatus:
        company.verificationStatus || COMPANY_VERIFICATION_STATUS.PENDING,
    }));

    /*
     * Repository bulk insert karega.
     */
    const importedCompanies = await importCompanies(formattedCompanies);

    return {
      message: "Companies imported successfully.",

      importedCount: importedCompanies.length,

      companies: importedCompanies,
    };
  } catch (error) {
    logger.error("Failed to import companies", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* 4. Export Companies                                                        */
/* -------------------------------------------------------------------------- */

/*
 * Admin Export button click karega.
 * Optional filters:
 * search
 * verificationStatus
 * Repository matching companies fetch karega.
 * Controller us data ko CSV format mein
 * convert karega.
 */
export const exportCompaniesService = async (filters = {}) => {
  try {
    const { search, verificationStatus } = filters;

    const companies = await getCompaniesForExport({
      search,
      verificationStatus,
    });

    /*
     * Export karne ke liye koi company nahi mili.
     */
    if (!companies || companies.length === 0) {
      throw new ApiError(404, "No companies found to export.");
    }

    /*
     * Controller ko raw company data return.
     * Controller:
     * data → CSV → response
     */
    return companies;
  } catch (error) {
    logger.error("Failed to export companies", {
      message: error.message,
    });

    throw error;
  }
};
/* -------------------------------------------------------------------------- */
/* Get Admin Company By ID                                                    */
/* -------------------------------------------------------------------------- */

/*
 * Admin company details ke liye.
 *
 * Admin kisi bhi company ko dekh sakta hai.
 * Isliye recruiter ownership validation nahi lagega.
 */
export const getAdminCompanyByIdService = async (companyId) => {
  try {
    return await getCompanyOrThrow(companyId);
  } catch (error) {
    logger.error("Failed to fetch admin company details", {
      message: error.message,
    });

    throw error;
  }
};