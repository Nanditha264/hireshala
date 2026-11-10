import ApiError from "../../../utils/apiError.util.js";
import { ROLES } from "../../../constants/roles.constant.js";

import {
  findCompanyById,
  findCompanyByRecruiterId,
} from "../repositories/company.repository.js";

/* -------------------------------------------------------------------------- */
/*                                Admin Only                                  */
/* -------------------------------------------------------------------------- */

export const adminMiddleware = async (
  req,
  res,
  next
) => {
  try {
    if (String(req.user?.role || "").toLowerCase() !== ROLES.ADMIN) {
      throw new ApiError(
        403,
        "Only admin can perform this action."
      );
    }

    next();
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                         Recruiter or Admin Only                            */
/* -------------------------------------------------------------------------- */

export const recruiterOrAdminMiddleware = async (
  req,
  res,
  next
) => {
  try {
    const role = String(req.user?.role || "").toLowerCase();
    if (![ROLES.RECRUITER, ROLES.ADMIN].includes(role)) {
      throw new ApiError(
        403,
        "Only recruiters or admins can perform this action."
      );
    }

    next();
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                           Company Owner Only                               */
/* -------------------------------------------------------------------------- */

export const companyOwnerMiddleware = async (
  req,
  res,
  next
) => {
  try {
    const company = await findCompanyById(
      req.validatedParams.id
    );

    if (!company) {
      throw new ApiError(
        404,
        "Company not found."
      );
    }

    if (
      company.createdBy.toString() !==
      req.user.id.toString()
    ) {
      throw new ApiError(
        403,
        "You are not authorized to access this company."
      );
    }

    // Future use in controller/service
    req.company = company;

    next();
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                        Admin OR Company Owner                              */
/* -------------------------------------------------------------------------- */

export const adminOrCompanyOwnerMiddleware =
  async (req, res, next) => {
    try {
      // Admin can access any company
      if (String(req.user?.role || "").toLowerCase() === ROLES.ADMIN) {
        return next();
      }

      const company = await findCompanyById(
        req.validatedParams.id
      );

      if (!company) {
        throw new ApiError(
          404,
          "Company not found."
        );
      }

      if (
        company.createdBy.toString() !==
        req.user.id.toString()
      ) {
        throw new ApiError(
          403,
          "You are not authorized to perform this action."
        );
      }

      req.company = company;

      next();
    } catch (error) {
      next(error);
    }
  };


  export const recruiterCompanyMiddleware = async (
  req,
  res,
  next
) => {
  try {
    const company = await findCompanyByRecruiterId(req.user.id);

    if (!company) {
      throw new ApiError(
        400,
        "Please register your company first."
      );
    }

    req.company = company;

    next();
  } catch (error) {
    next(error);
  }
};