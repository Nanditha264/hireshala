import ApiError from "../../../utils/apiError.util.js";
import applicationRepsitory from "../../application/repositories/application.repository.js";
import * as interviewRepository from "../repositories/interview.repository.js";
import { Status } from "../../application/models/application.model.js";

export const scheduleInterview = async (
  recruiterId,
  { applicationId, scheduledAt },
) => {
  const application =
    await applicationRepsitory.getApplicationById(applicationId);

  if (!application) {
    throw new ApiError(404, "Application not found");
  }

  // 2. Check for active existing interview
  const existingInterview = await interviewRepository.findByApplicationId(
    applicationId,
  );

  if (existingInterview) {
    throw new ApiError(
      400,
      "You already have an interview scheduled. Please complete or cancel it before scheduling a new one.",
    );
  }

  // 3. Conditionally extract job or internship ID
  const jobId =
    application.applicationType === "JOB" ? application.jobId : null;
  const internshipId =
    application.applicationType === "INTERNSHIP"
      ? application.internshipId
      : null;

  // 4. Create interview passing the resolved IDs
  const interview = await interviewRepository.create({
    recruiterId,
    applicationId,
    jobId,
    internshipId,
    scheduledAt,
  });

  // 5. Update application status
  await applicationRepsitory.updateApplicationStatus(
    applicationId,
    Status.INTERVIEW_SCHEDULED,
  );

  // 6. Return the created interview object
  return interview;
};

export const updateInterview = async ({
  interviewId,
  recruiterId,
  payload,
}) => {
  const interview = await interviewRepository.findById(interviewId);

  // console.log("Fetched Interview:", interview); // Log the fetched interview for debugging

  if (!interview) {
    throw new ApiError(404, "Interview not found.");
  }

  if (String(interview.recruiterId) !== String(recruiterId)) {
    throw new ApiError(403, "You are not authorized to update this interview.");
  }

  // Don't allow updates after completion/cancellation
  if (interview.status === "COMPLETED" || interview.status === "CANCELLED") {
    throw new ApiError(
      400,
      `Cannot update a ${interview.status.toLowerCase()} interview.`,
    );
  }

  // Optional: if cancelling, you can set additional fields here
  if (payload.status === "CANCELLED") {
    payload.cancelledAt = new Date();
  }

  if (payload.status === "COMPLETED") {
    payload.completedAt = new Date();
  }

  if (payload.status === "RESCHEDULED") {
    payload.rescheduledAt = new Date();
  }

  return interviewRepository.update(interviewId, payload);
};

export const getInterviewById = async (interviewId) => {
  const interview = await interviewRepository.findById(interviewId);

  if (!interview) {
    throw new ApiError(404, "Interview not found.");
  }

  return interview;
};

export const getRecruiterInterviews = async (recruiterId, query) => {
  return interviewRepository.findRecruiterInterviews(
    recruiterId,
    query.status,
    query.page,
    query.limit,
  );
};
