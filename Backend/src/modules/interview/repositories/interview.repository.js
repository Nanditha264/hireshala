import { Interview } from "../models/interview.model.js";
// import {Status} from "../models/interview.model.js";

export const create = ({
  applicationId,
  jobId,
  internshipId,
  recruiterId,
  scheduledAt,
}) => {
  return Interview.create({
    applicationId,
    jobId,
    internshipId,
    recruiterId,
    scheduledAt,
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
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Interview.countDocuments(filter),
  ]);

  return {
    interviews,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

export const findByApplicationId = (applicationId) => {
  return Interview.findOne({
    applicationId,
  })
    .populate("jobId")
    .populate("applicationId");
};
