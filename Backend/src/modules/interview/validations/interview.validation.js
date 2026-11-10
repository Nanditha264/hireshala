import mongoose from "mongoose";
import { z } from "zod";
import ApiError from "../../../utils/apiError.util.js";
import { Status } from "../models/interview.model.js";

const objectIdSchema = z
  .string()
  .refine((value) => mongoose.Types.ObjectId.isValid(value), {
    message: "Invalid ObjectId.",
  });

export const scheduleInterviewSchema = z.object({
  body: z
    .object({
      applicationId: objectIdSchema,
      scheduledAt: z.coerce.date({
        errorMap: (issue, { defaultError }) => ({
          message:
            issue.code === "invalid_type"
              ? "Scheduled date is required."
              : defaultError,
        }),
      }),
      interviewType: z.enum(["PHONE", "VIDEO", "ONSITE", "TECHNICAL", "HR"]).optional(),
      durationMinutes: z.coerce.number().int().min(10).max(240).optional(),
      meetingLink: z.string().trim().max(2048).optional(),
      location: z.string().trim().max(300).optional(),
      notes: z.string().trim().max(2000).optional(),
      timezone: z.string().trim().max(100).optional(),
    })
    .refine((data) => data.scheduledAt.getTime() > Date.now(), {
      message: "Scheduled date cannot be in the past.",
      path: ["scheduledAt"], // Associates the error directly with the field
    }),
});

export const updateInterviewSchema = z.object({
  params: z.object({
    interviewId: objectIdSchema,
  }),

  body: z
    .object({
      scheduledAt: z.coerce.date().optional(),
      interviewType: z.enum(["PHONE", "VIDEO", "ONSITE", "TECHNICAL", "HR"]).optional(),
      durationMinutes: z.coerce.number().int().min(10).max(240).optional(),
      meetingLink: z.string().trim().max(2048).optional(),
      location: z.string().trim().max(300).optional(),
      notes: z.string().trim().max(2000).optional(),
      timezone: z.string().trim().max(100).optional(),
      status: z.enum(Object.values(Status)).optional(),
    })
    .refine((body) => Object.keys(body).length > 0, {
      message: "At least one field must be provided.",
    }),
});

export const interviewIdSchema = z.object({
  params: z.object({
    interviewId: objectIdSchema,
  }),
});

export const interviewListSchema = z.object({
  query: z.object({
    status: z.enum(Object.values(Status)).optional(),
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
  }),
});

export const scheuleInterviewValidation = (req, res, next) => {
  const result = scheduleInterviewSchema.safeParse(req);

  if (!result.success) {
    return res
      .status(400)
      .json(new ApiError(400, null, "Validation failed.", result.error.errors));
  }

  next();
};

export const updateInterviewValidation = (req, res, next) => {
  const result = updateInterviewSchema.safeParse(req);

  if (!result.success) {
    return res
      .status(400)
      .json(new ApiError(400, null, "Validation failed.", result.error.errors));
  }

  next();
};

export const interviewIdValidation = (req, res, next) => {
  const result = interviewIdSchema.safeParse(req);

  if (!result.success) {
    return res
      .status(400)
      .json(new ApiError(400, "Validation failed.", result.error.errors));
  }

  next();
};

export const interviewListValidation = (req, res, next) => {
  const result = interviewListSchema.safeParse(req);

  if (!result.success) {
    return res
      .status(400)
      .json(new ApiError(400, null, "Validation failed.", result.error.errors));
  }

  next();
};
