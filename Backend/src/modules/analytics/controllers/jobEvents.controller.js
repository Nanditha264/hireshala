import {StatusCodes} from "http-status-codes";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import { recordEventsService, getJobPerformanceService } from "../services/jobEvents.service.js";
/*
on frontend side, make sure to include `credentials: "include"` in the fetch request to ensure cookies are sent along with the request. For example:
fetch(`${API_URL}/api/v1/job-events`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",   // <- this is the piece that matters
  body: JSON.stringify({ type: "impression", jobIds: [...] }),
});
*/
export const recordEvents = asyncHandler(async (req, res) => {
  const { type, jobIds } = req.body;
  const userId = req.user?.id ?? null;
  const visitorKey = userId ? String(userId) : req.cookies?.vid;

  await recordEventsService({
    type,
    jobIds,
    userAgent: req.get("user-agent"),
    userId,
    visitorKey,
  });

  res.sendStatus(StatusCodes.NO_CONTENT);
});

export const getJobPerformance = asyncHandler(async (req, res) => {
  const { jobId } = req.params;

  const data = await getJobPerformanceService({
    jobId,
    requesterId: req.user.id,
  });

  res.status(StatusCodes.OK).json({ success: true, data });
});