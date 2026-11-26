import Recruiter from "../../../recruiter/models/recruiter.model.js";
import { findDeletedRecruiterIds } from "../../recruiter-management/repositories/recruiter-access.repository.js";

export const getRecruiterStats = async () => {
  const deletedIds = await findDeletedRecruiterIds();

  const stats = await Recruiter.aggregate([
    { $match: { _id: { $nin: deletedIds } } },
    {
      $group: {
        _id: "$accountStatus",
        count: { $sum: 1 },
      },
    },
  ]);

  const result = {
    total: 0,
    underReview: 0,
    rejected: 0,
    approved: 0,
    onHold: 0,
  };

  stats.forEach((item) => {
    switch (item._id) {
      case "under_review":
        result.underReview = item.count;
        break;

      case "rejected":
        result.rejected = item.count;
        break;

      case "approved":
        result.approved = item.count;
        break;

      case "on_hold":
        result.onHold = item.count;
        break;
    }
  });

  result.total = await Recruiter.countDocuments({ _id: { $nin: deletedIds } });

  return result;
};

export const findRecruiters = async ({
  search,
  status,
  dateRange,
  page = 1,
  limit = 10,
}) => {
  const skip = (page - 1) * limit;

  const query = { _id: { $nin: await findDeletedRecruiterIds() } };

  // Search recruiter name or company name
  if (search) {
    query.$or = [
      {
        firstName: {
          $regex: search,
          $options: "i",
        },
      },
      {
        lastName: {
          $regex: search,
          $options: "i",
        },
      },
      {
        companyName: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  // Status filter
  if (status) {
    query.accountStatus = status;
  }
  // Last 30 Days filter
if (dateRange === "30") {
  const thirtyDaysAgo = new Date();

  thirtyDaysAgo.setDate(
    thirtyDaysAgo.getDate() - 30
  );

  query.createdAt = {
    $gte: thirtyDaysAgo,
  };
}

  const [recruiters, totalRecords] = await Promise.all([
    Recruiter.find(query)
      .populate({
        path: "userId",
        select: "email lastLogin",
      })
      .populate({
        path: "companyId",
        select: "industry companySize website location headquartersLocation",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Recruiter.countDocuments(query),
  ]);

  return {
    recruiters,
    totalRecords,
  };
};