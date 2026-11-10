import { Interview } from "../models/interview.model.js";
// import {Status} from "../models/interview.model.js";

export const create = ({
  applicationId,
  jobId,
  internshipId,
  recruiterId,
  scheduledAt,
  interviewType,
  durationMinutes,
  meetingLink,
  location,
  notes,
  timezone,
}) => {
  return Interview.create({
    applicationId,
    jobId,
    internshipId,
    recruiterId,
    scheduledAt,
    interviewType,
    durationMinutes,
    meetingLink,
    location,
    notes,
    timezone,
  });
};

export const findById = (id) => {
  return Interview.findById(id);
  // .populate("jobId")
  // .populate("applicationId");
};

export const update = (interviewId, payload) => {
  return Interview.findByIdAndUpdate(interviewId, payload, {
    new: true,
    runValidators: true,
  });
};

export const findRecruiterInterviews = async (
  recruiterId,
  status = null,
  page = 1,
  limit = 10,
) => {
  const filter = { recruiterId };

  if (status) {
    filter.status = status;
  }

  const pageNumber = Math.max(Number(page) || 1, 1);
  const limitNumber = Math.min(Math.max(Number(limit) || 10, 1), 100);
  const [interviews, total] = await Promise.all([
    Interview.find(filter)
      .populate("jobId", "title")
      .populate("internshipId", "title")
      .populate({
        path: "applicationId",
        select: "candidateId",
        populate: {
          path: "candidateId",
          select: "firstName lastName",
        },
      })
      .sort({ scheduledAt: 1 })
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber)
      .lean(),
    Interview.countDocuments(filter),
  ]);

  return {
    interviews,
    total,
    page: pageNumber,
    limit: limitNumber,
    totalPages: Math.ceil(total / limitNumber),
  };
};

export const findByApplicationId = (applicationId) => {
  return Interview.findOne({
    applicationId,
    status: { $in: ["UPCOMING", "RESCHEDULED"] },
  });
};
