import mongoose from "mongoose";
import Manager from "../models/manager.model.js";
import Counter from "../models/counter.model.js";
import Recruiter from "../../../recruiter/models/recruiter.model.js";
import User from "../../../auth/models/user.model.js";
import Job from "../../../job/models/job.model.js";
import Internship from "../../../internship/models/internship.model.js";
import Application from "../../../application/models/application.model.js";

export const generateManagerID = async (session) => {
  const counter = await Counter.findOneAndUpdate(
    { _id: "managerID" },
    { $inc: { seq: 1 } },
    {
      new: true,
      upsert: true,
      session,
      setDefaultsOnInsert: true,
    }
  );

  return `HSMG-${String(counter.seq).padStart(3, "0")}`;
};

export const createManager = async (managerData, session) => {
  const [manager] = await Manager.create([managerData], { session });
  return manager;
};

export const findManagerByUserId = async (userId) => {
  return Manager.findOne({ userId });
};

export const findManagerByIdOrManagerID = async (id) => {
  if (mongoose.isValidObjectId(id)) {
    const byId = await Manager.findById(id).populate({
      path: "userId",
      select: "email isActive isEmailVerified lastLogin",
    });
    if (byId) return byId;
  }
  return Manager.findOne({ managerID: id }).populate({
    path: "userId",
    select: "email isActive isEmailVerified lastLogin",
  });
};

/**
 * Fetch all managers with live performance statistics using O(1) Map lookups and batch database queries.
 */
export const findAllManagersWithStats = async ({ search = "", status = "all" } = {}) => {
  const managers = await Manager.find()
    .populate({
      path: "userId",
      select: "email isActive isEmailVerified lastLogin",
    })
    .sort({ createdAt: -1 })
    .lean();

  if (!managers.length) return [];

  // Filter in memory by search query and status
  const query = search.trim().toLowerCase();
  const filteredManagers = managers.filter((m) => {
    const user = m.userId || {};
    const matchesSearch =
      !query ||
      m.fullName?.toLowerCase().includes(query) ||
      m.managerID?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      m.mobileNumber?.includes(query);

    const isUserActive = user.isActive !== false;
    const currentStatus = isUserActive ? "active" : "inactive";

    const matchesStatus =
      status === "all" || currentStatus === status.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  if (!filteredManagers.length) return [];

  const managerMongoIds = filteredManagers.map((m) => m._id);

  // 1. Single batch query: fetch all recruiters assigned to any of these managers
  const recruiters = await Recruiter.find({
    manager: { $in: managerMongoIds },
  })
    .select("_id manager managedHiringHrId firstName lastName personalEmail companyEmail contactNumber accountStatus createdAt")
    .lean();

  // Group recruiters by managerId (O(1) Map lookup)
  const managerRecruitersMap = new Map();
  const allAssignedRecruiterIds = [];

  recruiters.forEach((r) => {
    const mgrKey = r.manager ? r.manager.toString() : "";
    if (!managerRecruitersMap.has(mgrKey)) {
      managerRecruitersMap.set(mgrKey, []);
    }
    managerRecruitersMap.get(mgrKey).push(r);
    allAssignedRecruiterIds.push(r._id);
  });

  // 2. Single batch query: fetch all jobs & internships across all assigned recruiters
  let targetMetricsMap = new Map();

  if (allAssignedRecruiterIds.length > 0) {
    const [allJobs, allInternships] = await Promise.all([
      Job.find({ recruiterId: { $in: allAssignedRecruiterIds } })
        .select("_id recruiterId")
        .lean(),
      Internship.find({ recruiterId: { $in: allAssignedRecruiterIds } })
        .select("_id recruiterId")
        .lean(),
    ]);

    // Build targetId -> recruiterId Map (O(1) lookup)
    const targetToRecruiterMap = new Map();
    const allTargetIds = [];

    allJobs.forEach((j) => {
      const idStr = j._id.toString();
      allTargetIds.push(j._id);
      targetToRecruiterMap.set(idStr, j.recruiterId ? j.recruiterId.toString() : "");
    });

    allInternships.forEach((i) => {
      const idStr = i._id.toString();
      allTargetIds.push(i._id);
      targetToRecruiterMap.set(idStr, i.recruiterId ? i.recruiterId.toString() : "");
    });

    // 3. Single batch aggregation for application counts
    if (allTargetIds.length > 0) {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const startOfYear = new Date(now.getFullYear(), 0, 1);

      const appAggregates = await Application.aggregate([
        {
          $match: {
            $or: [
              { jobId: { $in: allTargetIds } },
              { internshipId: { $in: allTargetIds } },
            ],
          },
        },
        {
          $project: {
            targetId: { $ifNull: ["$jobId", "$internshipId"] },
            createdAt: 1,
            isToday: { $gte: ["$createdAt", startOfDay] },
            isThisMonth: { $gte: ["$createdAt", startOfMonth] },
            isThisYear: { $gte: ["$createdAt", startOfYear] },
          },
        },
        {
          $group: {
            _id: "$targetId",
            total: { $sum: 1 },
            today: { $sum: { $cond: ["$isToday", 1, 0] } },
            thisMonth: { $sum: { $cond: ["$isThisMonth", 1, 0] } },
            thisYear: { $sum: { $cond: ["$isThisYear", 1, 0] } },
          },
        },
      ]);

      appAggregates.forEach((agg) => {
        if (agg._id) {
          targetMetricsMap.set(agg._id.toString(), {
            total: agg.total || 0,
            today: agg.today || 0,
            thisMonth: agg.thisMonth || 0,
            thisYear: agg.thisYear || 0,
          });
        }
      });
    }

    // Build recruiterId -> metrics Map
    const recruiterMetricsMap = new Map();
    targetToRecruiterMap.forEach((recruiterIdStr, targetIdStr) => {
      const metrics = targetMetricsMap.get(targetIdStr);
      if (metrics) {
        if (!recruiterMetricsMap.has(recruiterIdStr)) {
          recruiterMetricsMap.set(recruiterIdStr, {
            total: 0,
            today: 0,
            thisMonth: 0,
            thisYear: 0,
          });
        }
        const rm = recruiterMetricsMap.get(recruiterIdStr);
        rm.total += metrics.total;
        rm.today += metrics.today;
        rm.thisMonth += metrics.thisMonth;
        rm.thisYear += metrics.thisYear;
      }
    });

    targetMetricsMap = recruiterMetricsMap;
  }

  // 4. Assemble formatted manager records in-memory
  return filteredManagers.map((m) => {
    const user = m.userId || {};
    const mgrKey = m._id.toString();
    const assignedRecruiters = managerRecruitersMap.get(mgrKey) || [];

    let totalApplications = 0;
    let today = 0;
    let thisMonth = 0;
    let thisYear = 0;

    assignedRecruiters.forEach((r) => {
      const rm = targetMetricsMap.get(r._id.toString());
      if (rm) {
        totalApplications += rm.total;
        today += rm.today;
        thisMonth += rm.thisMonth;
        thisYear += rm.thisYear;
      }
    });

    const statusStr = user.isActive !== false ? "Active" : "Inactive";
    const accountCreated = m.createdAt
      ? new Date(m.createdAt).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "Recently";

    const expiryDate = m.expiryDate
      ? new Date(m.expiryDate).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "No expiry";

    const lastActive = user.lastLogin
      ? new Date(user.lastLogin).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "Active recently";

    return {
      _id: m._id.toString(),
      id: m.managerID,
      managerID: m.managerID,
      name: m.fullName,
      fullName: m.fullName,
      email: user.email || "",
      mobile: m.mobileNumber,
      mobileNumber: m.mobileNumber,
      status: statusStr,
      accountCreated,
      createdAt: m.createdAt,
      expiryDate,
      expiryDateRaw: m.expiryDate,
      lastActive,
      assignedHrs: assignedRecruiters.length,
      totalApplications: totalApplications.toLocaleString("en-IN"),
      totalApplicationsRaw: totalApplications,
      today: String(today),
      todayRaw: today,
      thisMonth: String(thisMonth),
      thisMonthRaw: thisMonth,
      thisYear: String(thisYear),
      thisYearRaw: thisYear,
    };
  });
};

/**
 * Dynamic KPI stats for Manager Control Center.
 */
export const getManagerStats = async () => {
  const managers = await Manager.find().populate({
    path: "userId",
    select: "isActive",
  }).lean();

  const totalManagers = managers.length;
  const activeManagers = managers.filter(
    (m) => m.userId && m.userId.isActive !== false
  ).length;

  const [assignedHrs, unassignedHrs] = await Promise.all([
    Recruiter.countDocuments({
      $or: [{ isManagedHiringHr: true }, { isAdminManaged: true }],
      manager: { $ne: null },
    }),
    Recruiter.countDocuments({
      $or: [{ isManagedHiringHr: true }, { isAdminManaged: true }],
      manager: null,
    }),
  ]);

  return {
    totalManagers,
    activeManagers,
    assignedHrs,
    unassignedHrs,
  };
};

/**
 * Fetch a single manager with detailed profile and list of assigned HR recruiters.
 */
export const getManagerWithAssignedHrs = async (id) => {
  const manager = await findManagerByIdOrManagerID(id);
  if (!manager) return null;

  const user = manager.userId || {};
  const recruiters = await Recruiter.find({ manager: manager._id })
    .select("_id managedHiringHrId firstName lastName personalEmail companyEmail contactNumber accountStatus createdAt")
    .lean();

  const recruiterIds = recruiters.map((r) => r._id);
  let totalApplications = 0;
  let today = 0;
  let thisMonth = 0;
  let thisYear = 0;

  if (recruiterIds.length > 0) {
    const [allJobs, allInternships] = await Promise.all([
      Job.find({ recruiterId: { $in: recruiterIds } }).select("_id").lean(),
      Internship.find({ recruiterId: { $in: recruiterIds } }).select("_id").lean(),
    ]);

    const targetIds = [
      ...allJobs.map((j) => j._id),
      ...allInternships.map((i) => i._id),
    ];

    if (targetIds.length > 0) {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const startOfYear = new Date(now.getFullYear(), 0, 1);

      const appAggregates = await Application.aggregate([
        {
          $match: {
            $or: [
              { jobId: { $in: targetIds } },
              { internshipId: { $in: targetIds } },
            ],
          },
        },
        {
          $project: {
            createdAt: 1,
            isToday: { $gte: ["$createdAt", startOfDay] },
            isThisMonth: { $gte: ["$createdAt", startOfMonth] },
            isThisYear: { $gte: ["$createdAt", startOfYear] },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            today: { $sum: { $cond: ["$isToday", 1, 0] } },
            thisMonth: { $sum: { $cond: ["$isThisMonth", 1, 0] } },
            thisYear: { $sum: { $cond: ["$isThisYear", 1, 0] } },
          },
        },
      ]);

      if (appAggregates.length > 0) {
        totalApplications = appAggregates[0].total || 0;
        today = appAggregates[0].today || 0;
        thisMonth = appAggregates[0].thisMonth || 0;
        thisYear = appAggregates[0].thisYear || 0;
      }
    }
  }

  const assignedHrsList = recruiters.map((r) => ({
    id: r.managedHiringHrId || `HR-${r._id.toString().slice(-4).toUpperCase()}`,
    recruiterId: r._id.toString(),
    name: `${r.firstName || ""} ${r.lastName || ""}`.trim() || "HR Recruiter",
    email: r.personalEmail || r.companyEmail || "",
    mobile: r.contactNumber || "",
  }));

  const statusStr = user.isActive !== false ? "Active" : "Inactive";
  const accountCreated = manager.createdAt
    ? new Date(manager.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Recently";

  const expiryDate = manager.expiryDate
    ? new Date(manager.expiryDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "No expiry";

  const lastActive = user.lastLogin
    ? new Date(user.lastLogin).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Active recently";

  return {
    _id: manager._id.toString(),
    id: manager.managerID,
    managerID: manager.managerID,
    name: manager.fullName,
    fullName: manager.fullName,
    email: user.email || "",
    mobile: manager.mobileNumber,
    mobileNumber: manager.mobileNumber,
    status: statusStr,
    accountCreated,
    createdAt: manager.createdAt,
    expiryDate,
    expiryDateRaw: manager.expiryDate,
    lastActive,
    assignedHrs: assignedHrsList.length,
    assignedHrsList,
    totalApplications: totalApplications.toLocaleString("en-IN"),
    today: String(today),
    thisMonth: String(thisMonth),
    thisYear: String(thisYear),
  };
};

/**
 * Update Manager profile and sync User status if changed.
 */
export const updateManager = async (id, updateData) => {
  const manager = await findManagerByIdOrManagerID(id);
  if (!manager) return null;

  if (updateData.fullName) manager.fullName = updateData.fullName.trim();
  if (updateData.name) manager.fullName = updateData.name.trim();
  if (updateData.mobileNumber) manager.mobileNumber = updateData.mobileNumber.trim();
  if (updateData.mobile) manager.mobileNumber = updateData.mobile.trim();

  if (updateData.expiryDate !== undefined) {
    if (!updateData.expiryDate || updateData.expiryDate === "No expiry") {
      manager.expiryDate = null;
    } else {
      manager.expiryDate = new Date(`${updateData.expiryDate}T00:00:00.000Z`);
    }
  }

  await manager.save();

  if (updateData.status && manager.userId) {
    const isActive = updateData.status.toLowerCase() === "active";
    await User.findByIdAndUpdate(manager.userId._id || manager.userId, {
      isActive,
    });
  }

  return findManagerByIdOrManagerID(manager._id);
};

/**
 * Toggle manager active/inactive status.
 */
export const toggleManagerStatus = async (id, status) => {
  const manager = await findManagerByIdOrManagerID(id);
  if (!manager) return null;

  const currentActive = manager.userId?.isActive !== false;
  let newActive = !currentActive;

  if (status) {
    newActive = status.toLowerCase() === "active";
  }

  if (manager.userId) {
    await User.findByIdAndUpdate(manager.userId._id || manager.userId, {
      isActive: newActive,
    });
  }

  return {
    id: manager.managerID,
    status: newActive ? "Active" : "Inactive",
    isActive: newActive,
  };
};

/**
 * Delete manager: unassigns all associated HR recruiters and deletes documents.
 */
export const deleteManager = async (id) => {
  const manager = await findManagerByIdOrManagerID(id);
  if (!manager) return false;

  // Unassign all recruiters under this manager
  await Recruiter.updateMany(
    { manager: manager._id },
    { $set: { manager: null } }
  );

  // Remove linked user and manager
  if (manager.userId) {
    await User.findByIdAndDelete(manager.userId._id || manager.userId);
  }
  await Manager.findByIdAndDelete(manager._id);

  return true;
};

/**
 * Assign an HR recruiter to a Manager.
 */
export const assignHrToManager = async (recruiterId, managerId) => {
  const manager = await findManagerByIdOrManagerID(managerId);
  if (!manager) {
    throw new Error("Manager not found");
  }

  let recruiter = null;
  if (mongoose.isValidObjectId(recruiterId)) {
    recruiter = await Recruiter.findById(recruiterId);
  }
  if (!recruiter) {
    recruiter = await Recruiter.findOne({ managedHiringHrId: recruiterId });
  }
  if (!recruiter) {
    throw new Error("HR Recruiter not found");
  }

  recruiter.manager = manager._id;
  await recruiter.save();

  return {
    recruiterId: recruiter._id.toString(),
    hrId: recruiter.managedHiringHrId,
    managerId: manager.managerID,
    managerName: manager.fullName,
  };
};

/**
 * Unassign an HR recruiter from their assigned Manager.
 */
export const unassignHrFromManager = async (recruiterId) => {
  let recruiter = null;
  if (mongoose.isValidObjectId(recruiterId)) {
    recruiter = await Recruiter.findById(recruiterId);
  }
  if (!recruiter) {
    recruiter = await Recruiter.findOne({ managedHiringHrId: recruiterId });
  }
  if (!recruiter) {
    throw new Error("HR Recruiter not found");
  }

  recruiter.manager = null;
  await recruiter.save();

  return {
    recruiterId: recruiter._id.toString(),
    hrId: recruiter.managedHiringHrId,
    unassigned: true,
  };
};

export default {
  generateManagerID,
  createManager,
  findManagerByUserId,
  findManagerByIdOrManagerID,
  findAllManagersWithStats,
  getManagerStats,
  getManagerWithAssignedHrs,
  updateManager,
  toggleManagerStatus,
  deleteManager,
  assignHrToManager,
  unassignHrFromManager,
};
