import asyncHandler from "../../../utils/asyncHandler.util.js";
import * as interviewService from "../services/interview.service.js";

import ApiResponse from "../../../utils/apiResponse.util.js";

export const scheduleInterview = asyncHandler(async (req, res) => {
  console.log("Request Body:", req.body); // Log the request body for debugging
  console.log("req.user:", req.user);
  const recruiterId = req.user.id;
  const interview = await interviewService.scheduleInterview(recruiterId, {
    applicationId: req.body.applicationId,
    scheduledAt: req.body.scheduledAt,
  });

  res
    .status(201)
    .json(new ApiResponse(201, interview, "Interview scheduled successfully."));
});

export const updateInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.updateInterview({
    interviewId: req.params.interviewId,
    recruiterId: req.user.id,
    payload: req.body,
  });

  res
    .status(200)
    .json(new ApiResponse(200, interview, "Interview updated successfully."));
});

export const getInterviewById = asyncHandler(async (req, res) => {
  const interview = await interviewService.getInterviewById(
    req.params.interviewId,
  );

  res.json(new ApiResponse(200, interview, "Interview fetched successfully."));
});

export const getRecruiterInterviews = asyncHandler(async (req, res) => {
  const interviews = await interviewService.getRecruiterInterviews(
    req.user.id,
    req.query,
  );

  res.json(
    new ApiResponse(200, interviews, "Interviews fetched successfully."),
  );
});
