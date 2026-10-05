import { z } from "zod";

export const getEnquiriesQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(1),

  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(10),
});

export const updateCorporateLaunchpadEnquiryStatusSchema = z.object({
    status: z.enum([
      "PENDING",
      "IN_PROGRESS",
      "RESOLVED",
      "CLOSED",
    ]),
  });