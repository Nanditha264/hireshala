import PremiumEnquiry from "../../../premium/models/premiumEnquiry.model.js";
import PremiumApplication from "../../../premium/models/premiumApplication.model.js";
import LaunchpadHelpEnquiry from "../../../premium/models/launchpadHelpEnquiry.model.js";

const populatePremiumApplicationCandidate = (query) =>
  query.populate({
    path: "candidateId",
    select: "firstName lastName userId",
    populate: {
      path: "userId",
      select: "email",
    },
  });

const findPremiumApplications = async ({
  page,
  limit,
  reviewStatus,
}) => {
  const filter = {
    applicationStatus: "SUBMITTED",
    ...(reviewStatus ? { reviewStatus } : {}),
  };

  const [applications, total] = await Promise.all([
    populatePremiumApplicationCandidate(
      PremiumApplication.find(filter)
        .sort({ submittedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
    ).lean(),
    PremiumApplication.countDocuments(filter),
  ]);

  return { applications, total };
};

const findPremiumApplicationById = async (applicationId) =>
  populatePremiumApplicationCandidate(
    PremiumApplication.findOne({
      _id: applicationId,
      applicationStatus: "SUBMITTED",
    })
  ).lean();

const updatePremiumApplicationReviewStatus = async (
  applicationId,
  reviewStatus
) =>
  PremiumApplication.findOneAndUpdate(
    {
      _id: applicationId,
      applicationStatus: "SUBMITTED",
    },
    {
      $set: { reviewStatus },
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  ).lean();

const getEnquiryStats = async (program) => {
  const [stats] = await PremiumEnquiry.aggregate([
    {
      $match: {
        program,
      },
    },
    {
      $group: {
        _id: null,
        totalEnquiries: { $sum: 1 },
        pendingEnquiries: {
          $sum: {
            $cond: [{ $eq: ["$status", "PENDING"] }, 1, 0],
          },
        },
        resolvedEnquiries: {
          $sum: {
            $cond: [
              { $in: ["$status", ["RESOLVED", "CLOSED"]] },
              1,
              0,
            ],
          },
        },
      },
    },
  ]);

  return (
    stats || {
      totalEnquiries: 0,
      pendingEnquiries: 0,
      resolvedEnquiries: 0,
    }
  );
};

const findEnquiries = async (program, { page, limit }) => {
  const skip = (page - 1) * limit;

  const filter = {
    program,
  };

  const [enquiries, total] = await Promise.all([
    PremiumEnquiry.find(filter)
      .select(
        "enquiryId fullName email whatsappNumber status createdAt"
      )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    PremiumEnquiry.countDocuments(filter),
  ]);

  return {
    enquiries,
    total,
  };
};

const findEnquiryById = async (program, enquiryId) => {
  return PremiumEnquiry.findOne({
    enquiryId,
    program,
  }).lean();
};

const updateEnquiryStatus = async (
  program,
  enquiryId,
  status
) => {
  return PremiumEnquiry.findOneAndUpdate(
    {
      enquiryId,
      program,
    },
    {
      $set: {
        status,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  ).lean();
};

const findAllEnquiriesForExport = async (program) => {
  return PremiumEnquiry.find({
    program,
  })
    .select(
      "enquiryId fullName email whatsappNumber supportSubject querySummary messageDescription status createdAt"
    )
    .sort({ createdAt: -1 })
    .lean();
};

const findCorporateLaunchpadHelpEnquiries = async ({ page, limit }) => {
  const skip = (page - 1) * limit;

  const [enquiries, total] = await Promise.all([
    LaunchpadHelpEnquiry.find()
      .select("fullName mobileNumber email topic question status createdAt")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    LaunchpadHelpEnquiry.countDocuments(),
  ]);

  return { enquiries, total };
};

export default {
  findPremiumApplications,
  findPremiumApplicationById,
  updatePremiumApplicationReviewStatus,
  getEnquiryStats,
  findEnquiries,
  findEnquiryById,
  updateEnquiryStatus,
  findAllEnquiriesForExport,
  findCorporateLaunchpadHelpEnquiries,
};
