import PremiumEnquiry from "../../../premium/models/premiumEnquiry.model.js";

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
      "enquiryId fullName email whatsappNumber interest status createdAt"
    )
    .sort({ createdAt: -1 })
    .lean();
};

export default {
  getEnquiryStats,
  findEnquiries,
  findEnquiryById,
  updateEnquiryStatus,
  findAllEnquiriesForExport,
};