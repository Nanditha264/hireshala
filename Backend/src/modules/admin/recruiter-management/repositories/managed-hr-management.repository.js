import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Recruiter from "../../../recruiter/models/recruiter.model.js";
import User from "../../../auth/models/user.model.js";
import Job from "../../../job/models/job.model.js";
import Internship from "../../../internship/models/internship.model.js";
import Application from "../../../application/models/application.model.js";
import Company, { COMPANY_VERIFICATION_STATUS } from "../../../company/models/company.model.js";
import ROLES from "../../../../constants/roles.constant.js";
import { KNOWN_MANAGED_HIRING_EMAILS } from "../../../recruiter/services/managedHiringLimits.service.js";

const formatHrRecord = (recruiter, stats = {}, jobsList = []) => {
  const user = recruiter.userId || {};
  const email = (
    recruiter.personalEmail ||
    user.email ||
    recruiter.companyEmail ||
    ""
  ).toLowerCase().trim();

  const firstName = recruiter.firstName || "";
  const lastName = recruiter.lastName || "";
  const name = `${firstName} ${lastName}`.trim() || recruiter.companyName || "HR Recruiter";

  const initials = firstName && lastName
    ? `${firstName[0]}${lastName[0]}`.toUpperCase()
    : (name.slice(0, 2) || "HR").toUpperCase();

  const isInactive =
    recruiter.accountStatus === "rejected" ||
    user.isActive === false;

  const status = isInactive ? "Inactive" : "Active";

  return {
    id: recruiter._id.toString(),
    recruiterId: recruiter._id.toString(),
    hrId: recruiter.managedHiringHrId || `HR-${recruiter._id.toString().slice(-4).toUpperCase()}`,
    name,
    firstName,
    lastName,
    email,
    mobile: recruiter.contactNumber || recruiter.contactNo || "98765 43210",
    initials,
    role: recruiter.designation || "Talent Acquisition HR",
    portalExpiry: recruiter.portalExpiry
      ? new Date(recruiter.portalExpiry).toISOString().slice(0, 10)
      : "2027-12-31",
    jobPostingLimit: recruiter.jobPostingLimit ?? 25,
    status,
    today: stats.today || 0,
    thisMonth: stats.thisMonth || 0,
    thisYear: stats.thisYear || 0,
    allTime: stats.allTime || 0,
    paymentCollectedThisMonth: ((stats.thisMonth || 0) * 299).toLocaleString("en-IN"),
    paidApplicationsThisMonth: stats.thisMonth || 0,
    amountThisMonth: (stats.thisMonth || 0) * 299,
    categories: ["Internships", "Fresher jobs"],
    isManagedHiring: true,
    postedJobs: jobsList,
  };
};

/**
 * Fetch all Managed Hiring HR Accounts with live posting and application metrics.
 */
export const findManagedHrAccounts = async ({ search = "", status = "All statuses" } = {}) => {
  const query = {
    $or: [
      { isManagedHiringHr: true },
      { isAdminManaged: true },
      { personalEmail: { $in: KNOWN_MANAGED_HIRING_EMAILS } },
    ],
  };

  const recruiters = await Recruiter.find(query)
    .populate({
      path: "userId",
      select: "email isActive isEmailVerified lastLogin",
    })
    .sort({ createdAt: -1 })
    .lean();

  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfYear = new Date(now.getFullYear(), 0, 1);

  const formattedList = await Promise.all(
    recruiters.map(async (r) => {
      const [jobs, internships] = await Promise.all([
        Job.find({ recruiterId: r._id })
          .select("title companyName category department workMode openings status createdAt")
          .lean(),
        Internship.find({ recruiterId: r._id })
          .select("title companyName category department workMode openings status createdAt")
          .lean(),
      ]);

      const jobIds = jobs.map((j) => j._id);
      const internshipIds = internships.map((i) => i._id);

      let today = 0;
      let thisMonth = 0;
      let thisYear = 0;
      let allTime = 0;

      if (jobIds.length > 0 || internshipIds.length > 0) {
        const [cntToday, cntMonth, cntYear, cntAll] = await Promise.all([
          Application.countDocuments({
            $or: [{ jobId: { $in: jobIds } }, { internshipId: { $in: internshipIds } }],
            createdAt: { $gte: startOfDay },
          }),
          Application.countDocuments({
            $or: [{ jobId: { $in: jobIds } }, { internshipId: { $in: internshipIds } }],
            createdAt: { $gte: startOfMonth },
          }),
          Application.countDocuments({
            $or: [{ jobId: { $in: jobIds } }, { internshipId: { $in: internshipIds } }],
            createdAt: { $gte: startOfYear },
          }),
          Application.countDocuments({
            $or: [{ jobId: { $in: jobIds } }, { internshipId: { $in: internshipIds } }],
          }),
        ]);

        today = cntToday;
        thisMonth = cntMonth;
        thisYear = cntYear;
        allTime = cntAll;
      }

      const combinedPostings = [
        ...jobs.map((j) => ({
          jobId: j._id.toString(),
          jobTitle: j.title,
          companyName: j.companyName || "Managed Hiring",
          category: j.category || "Fresher jobs",
          status: j.status,
          openings: j.openings || 1,
        })),
        ...internships.map((i) => ({
          jobId: i._id.toString(),
          jobTitle: i.title,
          companyName: i.companyName || "Managed Hiring",
          category: i.category || "Internships",
          status: i.status,
          openings: i.openings || 1,
        })),
      ];

      return formatHrRecord(
        r,
        { today, thisMonth, thisYear, allTime },
        combinedPostings
      );
    })
  );

  // Apply filters in memory
  return formattedList.filter((hr) => {
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      const matches =
        hr.name.toLowerCase().includes(q) ||
        hr.hrId.toLowerCase().includes(q) ||
        hr.email.toLowerCase().includes(q) ||
        hr.mobile.replace(/\s+/g, "").includes(q);
      if (!matches) return false;
    }

    if (status && status !== "All statuses" && status !== "All") {
      if (hr.status.toLowerCase() !== status.toLowerCase()) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Find single HR account by recruiterId.
 */
export const findManagedHrAccountById = async (recruiterId) => {
  const recruiter = await Recruiter.findById(recruiterId)
    .populate({
      path: "userId",
      select: "email isActive isEmailVerified lastLogin",
    })
    .lean();

  if (!recruiter) return null;
  return formatHrRecord(recruiter);
};

/**
 * Create a new Managed Hiring HR Account.
 */
export const createManagedHrAccount = async (data = {}) => {
  const {
    name = "",
    email = "",
    mobile = "",
    role = "Talent Acquisition HR",
    password = "Password@123",
    hrId,
    jobPostingLimit = 25,
    portalExpiry,
    status = "Active",
  } = data;

  if (!email || !String(email).trim()) {
    throw new Error("Email is required for creating an HR account");
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const isActive = String(status || "Active").toLowerCase() === "active";
  const plainPassword =
    password && String(password).trim().length >= 6
      ? String(password).trim()
      : "Password@123";

  // Find or create user
  let user = await User.findOne({ email: normalizedEmail }).select("+password");

  if (!user) {
    user = new User({
      email: normalizedEmail,
      password: plainPassword,
      role: ROLES.RECRUITER,
      provider: "LOCAL",
      isEmailVerified: true,
      isActive,
    });
    await user.save();
  } else {
    user.role = ROLES.RECRUITER;
    user.provider = "LOCAL";
    user.isEmailVerified = true;
    user.isActive = isActive;
    user.password = plainPassword; // marks modified, triggers pre('save') hash
    await user.save();
  }

  // Parse name
  const nameParts = String(name || "").trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || "HR";
  const lastName = nameParts.slice(1).join(" ") || "Recruiter";

  const assignedHrId =
    hrId || `HSMR-${Math.floor(100 + Math.random() * 900)}`;

  let recruiter = await Recruiter.findOne({
    $or: [{ userId: user._id }, { personalEmail: normalizedEmail }],
  });

  const parsedExpiry = portalExpiry
    ? new Date(portalExpiry)
    : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

  if (!recruiter) {
    recruiter = await Recruiter.create({
      userId: user._id,
      firstName,
      lastName,
      companyName: "HireShala Managed Hiring",
      personalEmail: normalizedEmail,
      contactNumber: mobile || "9876543210",
      contactNo: mobile || "9876543210",
      designation: role || "Talent Acquisition HR",
      isAdminManaged: true,
      isManagedHiringHr: true,
      managedHiringHrId: assignedHrId,
      jobPostingLimit: Number(jobPostingLimit) || 25,
      portalExpiry: parsedExpiry,
      accountStatus: isActive ? "approved" : "rejected",
      isCompanyVerified: true,
      profileCompleted: true,
    });
  } else {
    recruiter.userId = user._id;
    recruiter.firstName = firstName;
    recruiter.lastName = lastName;
    recruiter.personalEmail = normalizedEmail;
    recruiter.contactNumber = mobile || recruiter.contactNumber || "9876543210";
    recruiter.contactNo = mobile || recruiter.contactNo || "9876543210";
    recruiter.designation = role || recruiter.designation || "Talent Acquisition HR";
    recruiter.isAdminManaged = true;
    recruiter.isManagedHiringHr = true;
    recruiter.managedHiringHrId = assignedHrId;
    recruiter.jobPostingLimit = Number(jobPostingLimit) || 25;
    recruiter.portalExpiry = parsedExpiry;
    recruiter.accountStatus = isActive ? "approved" : "rejected";
    recruiter.isCompanyVerified = true;
    recruiter.profileCompleted = true;
    await recruiter.save();
  }

  // Ensure Company profile exists for this HR recruiter so they can post opportunities without error
  try {
    let company = await Company.findOne({
      $or: [
        { recruiterId: recruiter._id },
        { createdBy: recruiter._id },
        { officialEmail: normalizedEmail },
      ],
    });

    if (!company) {
      await Company.create({
        organizationName: recruiter.companyName || "HireShala Managed Hiring",
        industry: "Human Resources / Staffing",
        officialEmail: normalizedEmail,
        contactNumber: mobile || "9876543210",
        location: "India",
        verificationStatus: COMPANY_VERIFICATION_STATUS?.VERIFIED || "VERIFIED",
        createdBy: recruiter._id,
        createdByModel: "Recruiter",
        recruiterId: recruiter._id,
      });
    } else {
      if (company.verificationStatus !== (COMPANY_VERIFICATION_STATUS?.VERIFIED || "VERIFIED")) {
        company.verificationStatus = COMPANY_VERIFICATION_STATUS?.VERIFIED || "VERIFIED";
      }
      company.recruiterId = recruiter._id;
      await company.save();
    }
  } catch (compErr) {
    console.warn("Failed to auto-create company for managed HR:", compErr?.message);
  }

  const populated = recruiter.toObject ? recruiter.toObject() : { ...recruiter };
  populated.userId = {
    _id: user._id,
    email: user.email,
    isActive: user.isActive,
    isEmailVerified: user.isEmailVerified,
  };

  return formatHrRecord(populated);
};

/**
 * Update an existing Managed Hiring HR Account.
 */
export const updateManagedHrAccount = async (recruiterId, data = {}) => {
  let recruiter = null;
  if (mongoose.isValidObjectId(recruiterId)) {
    recruiter = await Recruiter.findById(recruiterId);
  }
  if (!recruiter) {
    recruiter = await Recruiter.findOne({
      $or: [
        { managedHiringHrId: recruiterId },
        { personalEmail: String(recruiterId).toLowerCase().trim() },
      ],
    });
  }
  if (!recruiter) return null;

  if (data.name) {
    const parts = String(data.name).trim().split(/\s+/).filter(Boolean);
    recruiter.firstName = parts[0] || recruiter.firstName;
    recruiter.lastName = parts.slice(1).join(" ") || recruiter.lastName;
  }

  if (data.mobile) {
    recruiter.contactNumber = data.mobile;
    recruiter.contactNo = data.mobile;
  }

  if (data.role) {
    recruiter.designation = data.role;
  }

  if (data.hrId) {
    recruiter.managedHiringHrId = data.hrId;
  }

  if (data.jobPostingLimit !== undefined) {
    recruiter.jobPostingLimit = Number(data.jobPostingLimit);
  }

  if (data.portalExpiry !== undefined) {
    recruiter.portalExpiry = data.portalExpiry ? new Date(data.portalExpiry) : null;
  }

  if (data.status) {
    const isActive = String(data.status).toLowerCase() === "active";
    recruiter.accountStatus = isActive ? "approved" : "rejected";
    if (recruiter.userId) {
      await User.findByIdAndUpdate(recruiter.userId, { isActive });
    }
  }

  // Update password if provided
  if (data.password && String(data.password).trim().length >= 6) {
    const plain = String(data.password).trim();
    if (recruiter.userId) {
      const u = await User.findById(recruiter.userId).select("+password");
      if (u) {
        u.password = plain;
        await u.save();
      }
    } else if (recruiter.personalEmail) {
      const u = await User.findOne({ email: recruiter.personalEmail.toLowerCase().trim() }).select("+password");
      if (u) {
        u.password = plain;
        await u.save();
      }
    }
  }

  recruiter.isManagedHiringHr = true;
  recruiter.isAdminManaged = true;
  await recruiter.save();

  let user = null;
  if (recruiter.userId) {
    user = await User.findById(recruiter.userId).lean();
  }

  const populated = recruiter.toObject ? recruiter.toObject() : { ...recruiter };
  if (user) {
    populated.userId = user;
  }

  return formatHrRecord(populated);
};

/**
 * Permanently delete a Managed Hiring HR account from MongoDB.
 */
export const deleteManagedHrAccount = async (recruiterId) => {
  let recruiter = null;
  if (mongoose.isValidObjectId(recruiterId)) {
    recruiter = await Recruiter.findById(recruiterId);
  }
  if (!recruiter) {
    recruiter = await Recruiter.findOne({
      $or: [
        { managedHiringHrId: recruiterId },
        { personalEmail: String(recruiterId).toLowerCase().trim() },
      ],
    });
  }

  if (!recruiter) {
    // Check if it's an email or user ID
    if (String(recruiterId).includes("@")) {
      await User.findOneAndDelete({ email: String(recruiterId).toLowerCase().trim() });
    } else if (mongoose.isValidObjectId(recruiterId)) {
      await User.findByIdAndDelete(recruiterId);
    }
    return { id: String(recruiterId), success: true, message: "Account deleted" };
  }

  const userId = recruiter.userId;
  const email = (recruiter.personalEmail || "").toLowerCase().trim();

  // Delete Recruiter record
  await Recruiter.findByIdAndDelete(recruiter._id);

  // Delete User auth record
  if (userId) {
    await User.findByIdAndDelete(userId);
  }
  if (email) {
    await User.findOneAndDelete({ email });
    // Also delete any auto-created Company
    await Company.deleteMany({ officialEmail: email });
  }

  return { id: recruiter._id.toString(), success: true, message: "Account deleted permanently" };
};

/**
 * Disable an HR account or permanently delete it.
 */
export const disableManagedHrAccount = async (recruiterId) => {
  return await deleteManagedHrAccount(recruiterId);
};

export default {
  findManagedHrAccounts,
  findManagedHrAccountById,
  createManagedHrAccount,
  updateManagedHrAccount,
  deleteManagedHrAccount,
  disableManagedHrAccount,
};
