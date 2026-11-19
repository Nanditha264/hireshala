import mongoose from "mongoose";
import ApiError from "../../../utils/apiError.util.js";
import logger from "../../../config/logger.config.js";
import { ROLES } from "../../../constants/roles.constant.js";

import Company, { COMPANY_VERIFICATION_STATUS } from "../models/company.model.js";
import { validateWebsiteLogoPayload } from "../utils/websiteLogo.validation.js";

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
  getAdminWebsiteLogos,
  createWebsiteLogoRepo,
  updateWebsiteLogoRepo,
  deleteWebsiteLogoRepo,
  updateWebsiteLogoVisibilityRepo,
  getDirectoryCompanies,
  getDirectoryCompaniesCount,
  getNotListedCompanies,
  getNotListedCompaniesCount,
  findCompanyByNormalizedName,
  countProtectedRecordsForCompany,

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

/**
 * Normalizes company name: trims whitespace, lowercases, and collapses multiple spaces.
 */
export const normalizeCompanyName = (name) => {
  if (!name || typeof name !== "string") return "";
  return name.trim().toLowerCase().replace(/\s+/g, " ");
};

/**
 * Formats a company document/object with both schema fields and frontend aliases.
 * Preserves all original Mongoose properties while guaranteeing dual-aliasing compatibility.
 */
export const formatCompanyDetails = (companyDoc, metrics = null) => {
  if (!companyDoc) return null;
  const comp = typeof companyDoc.toObject === "function" ? companyDoc.toObject() : { ...companyDoc };
  const idStr = comp._id ? comp._id.toString() : (comp.id ? String(comp.id) : "");

  return {
    ...comp,
    _id: comp._id,
    id: idStr,
    organizationName: comp.organizationName || comp.companyName || "",
    companyName: comp.organizationName || comp.companyName || "",
    logo: comp.logo || comp.companyIcon || "",
    companyIcon: comp.logo || comp.companyIcon || "",
    website: comp.website || comp.companyWebsite || "",
    companyWebsite: comp.website || comp.companyWebsite || "",
    officialEmail: comp.officialEmail || comp.contactEmail || comp.workEmail || "",
    contactEmail: comp.officialEmail || comp.contactEmail || comp.workEmail || "",
    workEmail: comp.officialEmail || comp.workEmail || comp.contactEmail || "",
    yearFounded: comp.yearFounded || comp.establishedYear || "",
    establishedYear: comp.yearFounded || comp.establishedYear || "",
    contactNumber: comp.contactNumber || comp.mobileNo || "",
    mobileNo: comp.contactNumber || comp.mobileNo || "",
    location: comp.location || "",
    fullAddress: comp.fullAddress || "",
    companyType: comp.companyType || "",
    industry: comp.industry || "Technology",
    totalRecruiters: metrics?.totalRecruiters ?? (comp.totalRecruiters !== undefined ? comp.totalRecruiters : 1),
    totalPost: metrics?.totalPost ?? (comp.totalPost !== undefined ? comp.totalPost : 0),
    totalSelections: metrics?.totalSelections ?? (comp.totalSelections !== undefined ? comp.totalSelections : 0),
  };
};

// In-process promise map to serialize concurrent unlisted company submissions for the same normalized name
const pendingCreationLocks = new Map();

export const withNormalizedNameLock = async (normalizedName, fn) => {
  if (!normalizedName) return await fn();

  while (pendingCreationLocks.has(normalizedName)) {
    try {
      await pendingCreationLocks.get(normalizedName);
    } catch {
      // Ignore errors from earlier operations; proceed to retry
    }
  }

  let resolveLock;
  const lockPromise = new Promise((resolve) => {
    resolveLock = resolve;
  });
  pendingCreationLocks.set(normalizedName, lockPromise);

  try {
    return await fn();
  } finally {
    pendingCreationLocks.delete(normalizedName);
    resolveLock();
  }
};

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
    const Recruiter = (await import("../../recruiter/models/recruiter.model.js")).default;
    const isObjId = mongoose.Types.ObjectId.isValid(recruiterId);

    // Deterministic lookup: First resolve by the authenticated userId
    let recruiter = await Recruiter.findOne({
      userId: isObjId ? new mongoose.Types.ObjectId(recruiterId) : recruiterId,
    });

    // Fall back to recruiter _id only if not found by userId
    if (!recruiter && isObjId) {
      recruiter = await Recruiter.findById(recruiterId);
    }

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found");
    }

    const payload = { ...companyData };
    if (!payload.organizationName && payload.companyName) {
      payload.organizationName = payload.companyName.trim();
    }
    if (!payload.website && payload.companyWebsite) {
      payload.website = payload.companyWebsite.trim();
    }
    if (!payload.logo && payload.companyIcon) {
      payload.logo = payload.companyIcon.trim();
    }
    if (!payload.officialEmail && (payload.contactEmail || payload.workEmail)) {
      payload.officialEmail = (payload.contactEmail || payload.workEmail).trim().toLowerCase();
    }

    if (payload.companyId !== undefined && payload.companyId !== null && payload.companyId !== "") {
      if (!mongoose.Types.ObjectId.isValid(payload.companyId)) {
        throw new ApiError(400, "Invalid Company Id");
      }

      const existingCompany = await findCompanyById(payload.companyId);
      if (!existingCompany) {
        throw new ApiError(404, "Company not found");
      }

      if (existingCompany.verificationStatus === COMPANY_VERIFICATION_STATUS.PENDING) {
        throw new ApiError(
          400,
          "Selected company is pending verification. Only verified companies can be selected from directory."
        );
      }

      if (existingCompany.verificationStatus === COMPANY_VERIFICATION_STATUS.REJECTED) {
        throw new ApiError(
          400,
          "Selected company is rejected. Only verified companies can be selected from directory."
        );
      }

      if (existingCompany.verificationStatus !== COMPANY_VERIFICATION_STATUS.VERIFIED) {
        throw new ApiError(
          400,
          "Selected company is not verified. Only verified companies can be selected from directory."
        );
      }

      // Safeguard against name mismatch when companyId was sent:
      const targetName = (payload.organizationName || payload.companyName || "").trim();
      const existingName = (existingCompany.organizationName || "").trim();
      const isNameMismatch =
        targetName &&
        normalizeCompanyName(targetName) !== normalizeCompanyName(existingName);

      if (!isNameMismatch) {
        let updatedRecruiter;
        try {
          updatedRecruiter = await Recruiter.findByIdAndUpdate(
            recruiter._id,
            {
              $set: {
                companyId: existingCompany._id,
                companyName: existingCompany.organizationName,
              },
            },
            { new: true, runValidators: true }
          );
        } catch (err) {
          logger.error("Failed to link recruiter profile to existing company", {
            recruiterId: recruiter._id,
            companyId: existingCompany._id,
            error: err.message,
          });
          throw new ApiError(500, `Failed to link recruiter profile to company: ${err.message}`);
        }

        if (!updatedRecruiter) {
          throw new ApiError(500, "Failed to link recruiter profile to company");
        }

        return formatCompanyDetails(existingCompany);
      }

      // Name mismatch: user entered an unlisted company name, ignore stale companyId
      delete payload.companyId;
    }

    // Recruiter submitted an unlisted company name:
    if (payload.organizationName) {
      const normalizedName = normalizeCompanyName(payload.organizationName);
      if (normalizedName) {
        return await withNormalizedNameLock(normalizedName, async () => {
          const escaped = normalizedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const nameRegex = new RegExp(`^${escaped}$`, "i");

          // Step A: If matching VERIFIED company exists, link to it rather than creating duplicate
          const existingVerified = await Company.findOne({
            organizationName: { $regex: nameRegex },
            verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
          });

          if (existingVerified) {
            const updatedRecruiter = await Recruiter.findByIdAndUpdate(
              recruiter._id,
              {
                $set: {
                  companyId: existingVerified._id,
                  companyName: existingVerified.organizationName,
                },
              },
              { new: true, runValidators: true }
            );

            if (!updatedRecruiter) {
              throw new ApiError(500, "Failed to link recruiter profile to company");
            }

            logger.info("Recruiter linked to existing verified company via normalized name match", {
              recruiterId: recruiter._id,
              companyId: existingVerified._id,
              matchedName: existingVerified.organizationName,
            });

            return formatCompanyDetails(existingVerified);
          }

          // Step B: If matching PENDING company exists, link to it (avoid creating multiple duplicate pending companies)
          const existingPending = await Company.findOne({
            organizationName: { $regex: nameRegex },
            verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
          });

          if (existingPending) {
            const updatedRecruiter = await Recruiter.findByIdAndUpdate(
              recruiter._id,
              {
                $set: {
                  companyId: existingPending._id,
                  companyName: existingPending.organizationName,
                },
              },
              { new: true, runValidators: true }
            );

            if (!updatedRecruiter) {
              throw new ApiError(500, "Failed to link recruiter profile to company");
            }

            logger.info("Recruiter linked to existing pending company via normalized name match", {
              recruiterId: recruiter._id,
              companyId: existingPending._id,
              matchedName: existingPending.organizationName,
            });

            return formatCompanyDetails(existingPending);
          }

          const recruiterCompany = await findCompanyByRecruiterId(recruiter._id);

          if (recruiterCompany && recruiterCompany.verificationStatus === COMPANY_VERIFICATION_STATUS.PENDING) {
            const updatedRecCompany = await updateCompany(recruiterCompany._id, payload);
            await Recruiter.findByIdAndUpdate(recruiter._id, {
              $set: {
                companyId: updatedRecCompany._id,
                companyName: updatedRecCompany.organizationName,
              },
            });
            return formatCompanyDetails(updatedRecCompany);
          }

          const created = await createCompany({
            ...payload,
            verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
            createdBy: recruiter._id,
            createdByModel: "Recruiter",
            recruiterId: recruiter._id,
          });

          // Concurrency safety net: Check if another process concurrently created a pending record
          let concurrentPending = null;
          try {
            concurrentPending = await Company.findOne({
              _id: { $ne: created._id },
              organizationName: { $regex: nameRegex },
              verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
            });
          } catch {
            // Ignore if findOne with $ne is not supported by mock
          }

          if (concurrentPending) {
            logger.warn("Concurrent duplicate company creation detected. Removing duplicate and linking canonical.", {
              duplicateId: created._id,
              canonicalId: concurrentPending._id,
              name: created.organizationName,
            });
            try {
              await deleteCompany(created._id);
            } catch (cleanupErr) {
              logger.error("Failed to cleanup concurrent duplicate company", {
                companyId: created._id,
                error: cleanupErr.message,
              });
            }

            const updatedRecruiter = await Recruiter.findByIdAndUpdate(
              recruiter._id,
              {
                $set: {
                  companyId: concurrentPending._id,
                  companyName: concurrentPending.organizationName,
                },
              },
              { new: true, runValidators: true }
            );

            if (!updatedRecruiter) {
              throw new ApiError(500, "Failed to link recruiter profile to company");
            }

            return formatCompanyDetails(concurrentPending);
          }

          let updatedRecruiter;
          try {
            updatedRecruiter = await Recruiter.findByIdAndUpdate(
              recruiter._id,
              {
                $set: {
                  companyId: created._id,
                  ...(created.organizationName ? { companyName: created.organizationName } : {}),
                },
              },
              { new: true, runValidators: true }
            );
          } catch (err) {
            logger.error("Failed to link recruiter to newly created company, rolling back company creation", {
              companyId: created._id,
              recruiterId: recruiter._id,
              error: err.message,
            });

            let rollbackErrorMsg = null;
            try {
              await deleteCompany(created._id);
            } catch (rollbackError) {
              rollbackErrorMsg = rollbackError.message;
              logger.error("Failed to rollback created company after recruiter update failure", {
                companyId: created._id,
                error: rollbackError.message,
              });
            }

            const message = rollbackErrorMsg
              ? `Failed to link recruiter to newly created company: ${err.message}. Critical: Rollback deletion of created company also failed (${rollbackErrorMsg}) - companyId: ${created._id}`
              : `Failed to link recruiter to newly created company: ${err.message}`;

            throw new ApiError(500, message);
          }

          if (!updatedRecruiter) {
            let rollbackErrorMsg = null;
            try {
              await deleteCompany(created._id);
            } catch (rollbackError) {
              rollbackErrorMsg = rollbackError.message;
              logger.error("Failed to rollback created company after recruiter not found", {
                companyId: created._id,
                error: rollbackError.message,
              });
            }

            const message = rollbackErrorMsg
              ? `Failed to link recruiter to newly created company: Recruiter record not found. Critical: Rollback deletion also failed (${rollbackErrorMsg}) - companyId: ${created._id}`
              : "Failed to link recruiter to newly created company: Recruiter record not found";

            throw new ApiError(500, message);
          }

          return formatCompanyDetails(created);
        });
      }
    }

    const recruiterCompany = await findCompanyByRecruiterId(recruiter._id);

    if (recruiterCompany && recruiterCompany.verificationStatus === COMPANY_VERIFICATION_STATUS.PENDING) {
      const updatedCompanyDoc = await updateCompany(recruiterCompany._id, payload);
      return formatCompanyDetails(updatedCompanyDoc);
    }

    const created = await createCompany({
      ...payload,
      verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
      createdBy: recruiter._id,
      createdByModel: "Recruiter",
    });

    return formatCompanyDetails(created);
  } catch (error) {
    logger.error("Failed to create company", {
      message: error.message,
    });

    throw error;
  }
};

export const getMyCompanyService = async (recruiterId) => {
  const company = await findCompanyByRecruiterId(recruiterId);
  return company ? formatCompanyDetails(company) : null;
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

    return formatCompanyDetails(company);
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
/* Directory & Not Listed Services                                            */
/* -------------------------------------------------------------------------- */

export const getDirectoryCompaniesService = async (queryParams = {}) => {
  try {
    const page = Math.max(1, Number(queryParams.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(queryParams.limit) || 10));
    const search = queryParams.search ? String(queryParams.search).trim() : undefined;
    const companyType = queryParams.companyType ? String(queryParams.companyType).trim() : undefined;
    const industry = queryParams.industry ? String(queryParams.industry).trim() : undefined;

    const [companies, total] = await Promise.all([
      getDirectoryCompanies({ page, limit, search, companyType, industry }),
      getDirectoryCompaniesCount({ search, companyType, industry }),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return {
      companies,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  } catch (error) {
    logger.error("Failed to fetch directory companies", {
      message: error.message,
    });
    throw error;
  }
};

export const getNotListedCompaniesService = async (queryParams = {}) => {
  try {
    const page = Math.max(1, Number(queryParams.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(queryParams.limit) || 10));
    const search = queryParams.search ? String(queryParams.search).trim() : undefined;

    const [companies, total] = await Promise.all([
      getNotListedCompanies({ page, limit, search }),
      getNotListedCompaniesCount({ search }),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return {
      companies,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  } catch (error) {
    logger.error("Failed to fetch not listed companies", {
      message: error.message,
    });
    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* Promote Company                                                            */
/* -------------------------------------------------------------------------- */

export const promoteCompanyService = async (companyId, promotionData = {}, adminId = null) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      throw new ApiError(400, "Invalid Company Id");
    }

    const company = await findCompanyById(companyId);
    if (!company) {
      throw new ApiError(404, "Company not found");
    }

    const targetName = (
      promotionData.organizationName ||
      promotionData.companyName ||
      company.organizationName ||
      ""
    ).trim();

    if (!targetName) {
      throw new ApiError(400, "Company name is required for promotion");
    }

    // Check duplicate verified company with identical normalized name (excluding this company._id)
    const normalizedTarget = normalizeCompanyName(targetName);
    const escaped = normalizedTarget.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const duplicateVerified = await Company.findOne({
      _id: { $ne: company._id },
      organizationName: { $regex: new RegExp(`^${escaped}$`, "i") },
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
    });

    if (duplicateVerified) {
      throw new ApiError(409, "A verified company with this name already exists in the directory.");
    }

    const targetEmail = (
      promotionData.officialEmail ||
      promotionData.contactEmail ||
      ""
    ).trim().toLowerCase();

    const targetFullAddress = (
      promotionData.fullAddress ||
      ""
    ).trim();

    const targetYearFounded = (
      promotionData.yearFounded ||
      promotionData.establishedYear ||
      ""
    ).trim();

    const updatePayload = {
      organizationName: targetName,
      website: (promotionData.website || promotionData.companyWebsite || company.website || "").trim(),
      companyType: (promotionData.companyType || company.companyType || "").trim(),
      logo: (promotionData.logo || promotionData.companyIcon || company.logo || "").trim(),
      industry: (promotionData.industry || company.industry || "Technology").trim(),
      location: (promotionData.location || company.location || "").trim(),
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
    };

    if (targetEmail) {
      updatePayload.officialEmail = targetEmail;
    }
    if (targetFullAddress) {
      updatePayload.fullAddress = targetFullAddress;
    }
    if (targetYearFounded) {
      updatePayload.yearFounded = targetYearFounded;
    }

    // Update the same company document in-place (_id remains unchanged)
    const updated = await Company.findByIdAndUpdate(
      company._id,
      { $set: updatePayload },
      { new: true, runValidators: true }
    );

    // Synchronize companyName across all linked recruiters
    try {
      const Recruiter = (await import("../../recruiter/models/recruiter.model.js")).default;
      await Recruiter.updateMany(
        { companyId: company._id },
        { $set: { companyName: updated.organizationName } }
      );
    } catch (recruiterSyncErr) {
      logger.warn("Recruiter name sync warning during company promotion", {
        companyId: company._id,
        error: recruiterSyncErr.message,
      });
    }

    logger.info("Admin promoted company to directory", {
      companyId: company._id,
      adminId,
      organizationName: updated.organizationName,
    });

    return formatCompanyDetails(updated);
  } catch (error) {
    logger.error("Failed to promote company", {
      message: error.message,
    });
    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/* Verify Company                                                             */
/* -------------------------------------------------------------------------- */

export const verifyCompanyService = async (companyId, adminId = null, body = {}) => {
  return await promoteCompanyService(companyId, body, adminId);
};

/* -------------------------------------------------------------------------- */
/* Delete Company                                                             */
/* -------------------------------------------------------------------------- */

export const deleteCompanyService = async (companyId, userOrRole) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      throw new ApiError(400, "Invalid Company Id");
    }

    const company = await findCompanyById(companyId);
    if (!company) {
      throw new ApiError(404, "Company not found");
    }

    // Role check: If object with role is passed, verify admin role
    const role = typeof userOrRole === "object" ? userOrRole?.role : null;
    const userId = typeof userOrRole === "object" ? userOrRole?.id || userOrRole?._id : userOrRole;
    if (role && String(role).toLowerCase() !== ROLES.ADMIN) {
      throw new ApiError(403, "Only admin can perform this action.");
    }

    // Safeguard 1: Do not delete verified companies through this pending workflow
    if (company.verificationStatus === COMPANY_VERIFICATION_STATUS.VERIFIED) {
      throw new ApiError(400, "Cannot delete a verified company through the pending company workflow.");
    }

    // Safeguard 2: Prevent deletion if active jobs or internships reference this company
    const { jobCount, internshipCount } = await countProtectedRecordsForCompany(company._id);
    if (jobCount > 0 || internshipCount > 0) {
      throw new ApiError(
        409,
        `Cannot delete company: Protected records (${jobCount} jobs, ${internshipCount} internships) reference this company.`
      );
    }

    // 1. Safely unlink referencing recruiters before deleting company
    const Recruiter = (await import("../../recruiter/models/recruiter.model.js")).default;
    try {
      await Recruiter.updateMany(
        { companyId: company._id },
        { $set: { companyId: null } }
      );
    } catch (recruiterUnlinkErr) {
      logger.error("Failed to unlink recruiters before company deletion, aborting deletion", {
        companyId: company._id,
        error: recruiterUnlinkErr.message,
      });
      throw new ApiError(500, `Failed to unlink referencing recruiters: ${recruiterUnlinkErr.message}`);
    }

    // 2. Delete the company document with compensation rollback on failure
    try {
      await deleteCompany(company._id);
    } catch (deleteError) {
      logger.error("Company deletion failed after unlinking recruiters, attempting compensation rollback", {
        companyId: company._id,
        error: deleteError.message,
      });

      // Rollback: Re-link the recruiters who were referencing this company
      try {
        await Recruiter.updateMany(
          { companyName: company.organizationName, companyId: null },
          { $set: { companyId: company._id } }
        );
        logger.info("Compensation rollback successful: re-linked recruiters after company deletion failure", {
          companyId: company._id,
        });
      } catch (rollbackErr) {
        logger.error("CRITICAL: Recruiter re-linking compensation rollback failed after company deletion failure", {
          companyId: company._id,
          error: rollbackErr.message,
        });
        throw new ApiError(
          500,
          `Failed to delete company: ${deleteError.message}. Critical: Rollback re-linking of recruiters also failed: ${rollbackErr.message}`
        );
      }

      throw deleteError;
    }

    logger.info("Admin deleted pending company", {
      companyId: company._id,
      deletedBy: userId,
    });

    return {
      message: "Pending company submission deleted successfully.",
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

/*
 * Get all Website Logos for Admin Tab
 */
export const getWebsiteLogosService = async () => {
  try {
    return await getAdminWebsiteLogos();
  } catch (error) {
    logger.error("Failed to fetch admin website logos", { message: error.message });
    throw error;
  }
};

/*
 * Create Website Logo (Admin)
 */
export const createWebsiteLogoService = async (data, adminId) => {
  try {
    validateWebsiteLogoPayload(data);
    if (!data.name && !data.organizationName) {
      throw new ApiError(400, "Company name is required.");
    }
    return await createWebsiteLogoRepo(data, adminId);
  } catch (error) {
    logger.error("Failed to create website logo", { message: error.message });
    throw error;
  }
};

/*
 * Update Website Logo (Admin)
 */
export const updateWebsiteLogoService = async (id, data) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, `Invalid company ID: ${id}`);
    }
    validateWebsiteLogoPayload(data);
    const updated = await updateWebsiteLogoRepo(id, data);
    if (!updated) {
      throw new ApiError(404, "Website logo record not found.");
    }
    return updated;
  } catch (error) {
    logger.error("Failed to update website logo", { id, message: error.message });
    throw error;
  }
};

/*
 * Delete Website Logo (Admin)
 */
export const deleteWebsiteLogoService = async (id) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, `Invalid company ID: ${id}`);
    }
    const deleted = await deleteWebsiteLogoRepo(id);
    if (!deleted) {
      throw new ApiError(404, "Website logo record not found.");
    }
    return deleted;
  } catch (error) {
    logger.error("Failed to delete website logo", { id, message: error.message });
    throw error;
  }
};

/*
 * Update Website Logo Visibility (Admin)
 */
export const updateWebsiteLogoVisibilityService = async (id, showOnWebsite) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, `Invalid company ID: ${id}`);
    }
    const updated = await updateWebsiteLogoVisibilityRepo(id, showOnWebsite);
    if (!updated) {
      throw new ApiError(404, "Website logo record not found.");
    }
    return updated;
  } catch (error) {
    logger.error("Failed to update website logo visibility", { id, showOnWebsite, message: error.message });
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
    const payload = { ...companyData };
    if (!payload.organizationName && payload.companyName) {
      payload.organizationName = payload.companyName.trim();
    }
    if (!payload.website && payload.companyWebsite) {
      payload.website = payload.companyWebsite.trim();
    }
    if (!payload.logo && payload.companyIcon) {
      payload.logo = payload.companyIcon.trim();
    }
    if (!payload.officialEmail && (payload.contactEmail || payload.workEmail)) {
      payload.officialEmail = (payload.contactEmail || payload.workEmail).trim().toLowerCase();
    }
    if (!payload.fullAddress && payload.companyDescription) {
      payload.fullAddress = payload.companyDescription.trim();
    }
    if (!payload.yearFounded && payload.establishedYear) {
      payload.yearFounded = String(payload.establishedYear).trim();
    }

    let initialVerificationStatus =
      payload.verificationStatus || COMPANY_VERIFICATION_STATUS.PENDING;

    // Check if company is being assigned to the Premium / Managed Recruiter
    if (payload.recruiterId) {
      const Recruiter = mongoose.model("Recruiter");
      const recruiter = await Recruiter.findById(payload.recruiterId)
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
    const created = await createAdminCompany({
      ...payload,

      createdBy: adminId,
      createdByModel: "Admin",
      recruiterId: payload.recruiterId || null,

      /*
       * Managed recruiter gets VERIFIED; all other companies remain PENDING.
       */
      verificationStatus: initialVerificationStatus,
    });

    return formatCompanyDetails(created);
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
    const company = await getCompanyOrThrow(companyId);
    let metrics = { totalRecruiters: 1, totalPost: 0, totalSelections: 0 };
    try {
      const Recruiter = (await import("../../recruiter/models/recruiter.model.js")).default;
      const [recruiterCount, protectedCounts] = await Promise.all([
        Recruiter.countDocuments({ companyId: company._id }),
        countProtectedRecordsForCompany(company._id).catch(() => ({ total: 0 })),
      ]);
      metrics = {
        totalRecruiters: Math.max(1, recruiterCount),
        totalPost: protectedCounts?.total || 0,
        totalSelections: 0,
      };
    } catch {}
    return formatCompanyDetails(company, metrics);
  } catch (error) {
    logger.error("Failed to fetch admin company details", {
      message: error.message,
    });

    throw error;
  }
};