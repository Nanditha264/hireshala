import Interview, { Status as InterviewStatus } from "../../../interview/models/interview.model.js";
import ApiError from "../../../../utils/apiError.util.js";

export const getAllInterviewsService = async ({
  status,
  interviewType,
  startDate,
  endDate,
  page = 1,
  limit = 10,
}) => {
  const query = {};

  if (status) {
    query.status = status.toUpperCase();
  }

  if (interviewType) {
    query.interviewType = interviewType.toUpperCase();
  }

  if (startDate || endDate) {
    query.scheduledAt = {};
    if (startDate) {
      query.scheduledAt.$gte = new Date(startDate);
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query.scheduledAt.$lte = end;
    }
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [interviews, totalRecords] = await Promise.all([
    Interview.find(query)
      .populate("applicationId")
      .populate("jobId", "title companyId location package workMode")
      .populate("internshipId", "title companyId location stipend workMode")
      .populate("recruiterId", "firstName lastName email contactNumber")
      .sort({ scheduledAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Interview.countDocuments(query),
  ]);

  const totalPages = Math.ceil(totalRecords / Number(limit)) || 1;

  return {
    interviews,
    pagination: {
      currentPage: Number(page),
      limit: Number(limit),
      totalRecords,
      totalPages,
    },
  };
};

export const getInterviewByIdService = async (id) => {
  const interview = await Interview.findById(id)
    .populate("applicationId")
    .populate("jobId")
    .populate("internshipId")
    .populate("recruiterId", "firstName lastName email contactNumber")
    .lean();

  if (!interview) {
    throw new ApiError(404, "Interview not found");
  }

  return interview;
};

export const updateInterviewService = async (id, updateData) => {
  const interview = await Interview.findById(id);
  if (!interview) {
    throw new ApiError(404, "Interview not found");
  }

  if (updateData.scheduledAt && new Date(updateData.scheduledAt).getTime() !== new Date(interview.scheduledAt).getTime()) {
    interview.rescheduledAt = new Date();
    interview.status = InterviewStatus.RESCHEDULED;
  }

  const allowedFields = [
    "scheduledAt",
    "interviewType",
    "durationMinutes",
    "meetingLink",
    "location",
    "notes",
    "timezone",
  ];

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      interview[field] = updateData[field];
    }
  }

  if (updateData.status && (!updateData.scheduledAt || interview.status !== InterviewStatus.RESCHEDULED)) {
    interview.status = updateData.status;
  }

  await interview.save();

  return interview;
};

export const cancelInterviewService = async (id, { reason } = {}) => {
  const interview = await Interview.findById(id);
  if (!interview) {
    throw new ApiError(404, "Interview not found");
  }

  interview.status = InterviewStatus.CANCELLED;
  interview.cancelledAt = new Date();
  if (reason) {
    interview.notes = interview.notes
      ? `${interview.notes} | Cancellation Reason: ${reason}`
      : `Cancellation Reason: ${reason}`;
  }

  await interview.save();

  return interview;
};

export const getInterviewStatsService = async () => {
  const breakdown = await Interview.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const stats = {
    total: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0,
    rescheduled: 0,
    missed: 0,
  };

  breakdown.forEach((b) => {
    stats.total += b.count;
    const key = (b._id || "").toLowerCase();
    if (key in stats) {
      stats[key] = b.count;
    }
  });

  return stats;
};
