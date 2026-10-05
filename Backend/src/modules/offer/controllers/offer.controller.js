import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import {
  downloadOfferPdfService,
  getRecruiterOfferByIdService, getRecruiterOfferStatsService,
  listRecruiterOffersService,  sendOfferReminderService,
  sendOfferService, streamOffersCsvService, updateOfferStatusService,
} from "../services/offer.service.js";


// Handles the request to retrieve recruiter offers.
export const listRecruiterOffersController = asyncHandler(async (req, res) => {
  const result = await listRecruiterOffersService(req.user, req.validatedQuery);

  return res.status(200).json(
    new ApiResponse(200, result, "Offers fetched successfully.")
  );
});


// Fetches offer statistics for the logged-in recruiter.
export const getRecruiterOfferStatsController = asyncHandler(async (req, res) => {
  const stats = await getRecruiterOfferStatsService(req.user);

  return res.status(200).json(
    new ApiResponse(200, stats, "Offer stats fetched successfully.")
  );
});


// Retrieves a specific offer by its ID for the authenticated recruiter.
export const getRecruiterOfferByIdController = asyncHandler(async (req, res) => {
  const offer = await getRecruiterOfferByIdService(req.user, req.validatedParams.offerId);

  return res.status(200).json(
    new ApiResponse(200, offer, "Offer fetched successfully.")
  );
});


// // Sends an offer to the specified candidate and returns the processed offer details.
export const sendOfferController = asyncHandler(async (req, res) => {
  const result = await sendOfferService(
    req.user, req.validatedParams.candidateId, req.validatedBody
  );

  return res.status(201).json(
    new ApiResponse(201, result, "Offer processed successfully.")
  );
});


// Updates the status of the specified offer and returns the updated offer details.
export const updateOfferStatusController = asyncHandler(async (req, res) => {
  
  const offer = await updateOfferStatusService(
    req.user, req.validatedParams.offerId,
    req.validatedBody
  );

  return res.status(200).json(
    new ApiResponse(200, offer, "Offer status updated successfully.")
  );
});


// Sends a reminder for the specified offer and returns the updated offer details.
export const sendOfferReminderController = asyncHandler(async (req, res) => {
  const offer = await sendOfferReminderService(req.user, req.validatedParams.offerId);

      return res.status(200).json(
    new ApiResponse(200, offer, "Offer reminder sent successfully.")
  );
});


// Exports the recruiter's offers as a downloadable CSV file.
export const exportOffersCsvController = asyncHandler(async (req, res) => {
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", "attachment; filename=offers.csv");
  res.status(200);

  await streamOffersCsvService(req.user, res, req.validatedQuery);
  return res.end();
});


// Downloads the specified offer letter as a PDF file.
export const downloadOfferPdfController = asyncHandler(async (req, res) => {
  const { filename, buffer } = await downloadOfferPdfService(
    req.user, req.validatedParams.offerId
  );

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=${filename}`);

  return res.status(200).send(buffer);
});


