import ApiError from "../../../utils/apiError.util.js";
import env from "../../../config/env.config.js";
import { sendMail } from "../../../services/email.service.js";
import { sendWhatsAppTemplate } from "../../../services/whatsapp.service.js";
import { createNotification } from "../../notification/services/notification.service.js";
import { NOTIFICATION_TYPES } from "../../notification/models/notification.model.js";
import { OFFER_EVENTS, emitOfferEvent } from "../events/offer.events.js";
import { findRecruiterByUserId } from "../../recruiter/repositories/recruiter.repository.js";
import { OFFER_STATUSES } from "../models/offer.model.js";
import {
  createOffer, findOfferByCandidateAndPosting,
  findOfferById,updateOfferById,
} from "../repositories/offer.repository.js";

import { buildOfferEmail } from "./offer-email.service.js";
import { ensureRecruiter, getUserId, normalizeOffer } from "./offer.helpers.js";
import {
  resolveCandidate,
  resolveCandidateWhatsAppNumber,
  resolvePosting,
} from "./offer-resolver.service.js";
const resolveCompanyName = async (user, bodyCompanyName) => {
  if (bodyCompanyName) return bodyCompanyName;

  const recruiter = await findRecruiterByUserId(getUserId(user));

  return recruiter?.companyName || user?.companyName || "HireShala Partner Company";
};

const buildStatusUpdateData = (status, body, existing, now) => {
  const updateData = { status };

  if (status === OFFER_STATUSES.ACCEPTED) updateData.acceptedAt = now;
  if (status === OFFER_STATUSES.REJECTED) updateData.rejectedAt = now;
  if (status === OFFER_STATUSES.ON_HOLD) {
    updateData.metadata = existing.metadata
      ? { ...existing.metadata, holdReason: body.reason }
      : { holdReason: body.reason };
  }

  return updateData;
};

export const sendOfferService = async (user, candidateId, body = {}) => 
  {
  const recruiterId = ensureRecruiter(user);
  const offerType = body.offerType;
  const jobId = body.jobId || null;
  const internshipId = body.internshipId || null;

  const candidate = await resolveCandidate(candidateId, body);
  if (!candidate.candidateEmail)
   {
    throw new ApiError(400, "Candidate email is required.");
  }

  const posting = await resolvePosting({ offerType, jobId, internshipId, body });
  if (!posting.role || !posting.department || posting.compensation === undefined || posting.compensation === null)
   {
    throw new ApiError(400, "Role, department, and compensation are required.");
  }

  const existing = await findOfferByCandidateAndPosting({
    candidateId, jobId,
    internshipId, recruiterId,
  });

  if (existing) 
    {
    throw new ApiError(409, "An offer already exists for this candidate and posting.");
  }

  const companyName = await resolveCompanyName(user, body.companyName);
  const email = buildOfferEmail({
    candidateName: candidate.candidateName,
    role: posting.role,
    department: posting.department,
    compensation: posting.compensation,
    compensationType: posting.compensationType,
    targetDoj: body.targetDoj,
    companyName, offerType,
  });

  const shouldSendEmail = body.sendEmail !== false;
  // sendEmail is the checkbox used by the offer model. deliverEmail remains
  // an opt-out compatibility flag for callers that explicitly set it false.
  const shouldDeliverEmail = shouldSendEmail && body.deliverEmail !== false;

  // Create the offer before delivery so no email can go out without a DB record.
  let offer = await createOffer({
    offerType, candidateId,
    recruiterId, jobId,
    internshipId,
    candidateName: candidate.candidateName,
    candidateEmail: candidate.candidateEmail,
    candidateWhatsAppNumber: candidate.candidateWhatsAppNumber,
    role: posting.role,
    department: posting.department,
    compensation: posting.compensation,
    compensationType: posting.compensationType,
    targetDoj: body.targetDoj,
    companyName,
    emailSubject: body.emailSubject || email.subject,
    emailHtml: body.emailHtml || email.html,
    emailText: body.emailText || email.text,
    status: OFFER_STATUSES.UNDER_REVIEW,
    emailSentAt: null,
    metadata: body.metadata,
  });

  if (shouldDeliverEmail) {
    await sendMail({
      to: candidate.candidateEmail,
      subject: body.emailSubject || email.subject,
      html: body.emailHtml || email.html,
      text: body.emailText || email.text,
    });

    // Mark sent only after the mailer accepts the candidate recipient.
    offer = await updateOfferById(offer._id, recruiterId, {
      status: OFFER_STATUSES.UNDER_REVIEW,
      emailSentAt: new Date(),
    });

    await createNotification({
      recipient: candidate.notificationRecipientId,
      title: "Offer letter received",
      message: `You have received an offer letter for the ${posting.role} position at ${companyName}.`,
      type: NOTIFICATION_TYPES.OFFER_RECEIVED,
      metadata: { offerId: offer._id, role: posting.role },
    });
  }

  emitOfferEvent(OFFER_EVENTS.CREATED, offer);
  if (shouldDeliverEmail) emitOfferEvent(OFFER_EVENTS.SENT, offer);

  return normalizeOffer(offer.toObject ? offer.toObject() : offer);
};

export const updateOfferStatusService = async (user, offerId, body = {}) => {
  const recruiterId = ensureRecruiter(user);
  const status = body.status;

  const existing = await findOfferById(offerId, recruiterId);
  if (!existing) throw new ApiError(404, "Offer not found.");

  if (
    body.status === OFFER_STATUSES.ACCEPTED &&
    !existing.emailSentAt &&
    existing.status !== OFFER_STATUSES.ACCEPTED
  ) {
    throw new ApiError(400, "Only a sent offer can be marked as accepted.");
  }

  const now = new Date();
  const updateData = buildStatusUpdateData(status, body, existing, now);
  const offer = await updateOfferById(offerId, recruiterId, updateData);

  const statusNotification = {
    [OFFER_STATUSES.ACCEPTED]: {
      title: "Offer accepted",
      message: `${offer.candidateName} accepted the offer for ${offer.role}.`,
      type: NOTIFICATION_TYPES.OFFER_ACCEPTED,
    },
    [OFFER_STATUSES.REJECTED]: {
      title: "Offer declined",
      message: `${offer.candidateName} declined the offer for ${offer.role}.`,
      type: NOTIFICATION_TYPES.OFFER_REJECTED,
    },
  }[status];

  if (statusNotification) {
    await createNotification({
      recipient: recruiterId,
      ...statusNotification,
      metadata: { offerId: offer._id, candidateId: offer.candidateId },
    });
  }

  emitOfferEvent(OFFER_EVENTS.STATUS_UPDATED, { offer, previousStatus: existing.status });

  return normalizeOffer(offer);
};

export const sendOfferReminderService = async (user, offerId) => {
  const recruiterId = ensureRecruiter(user);
  const offer = await findOfferById(offerId, recruiterId);
  if (!offer) throw new ApiError(404, "Offer not found.");

  const whatsAppNumber = offer.candidateWhatsAppNumber ||
    await resolveCandidateWhatsAppNumber(offer.candidateId);

  await sendWhatsAppTemplate({
    to: whatsAppNumber,
    templateName: env.WHATSAPP_OFFER_REMINDER_TEMPLATE,
    parameters: [offer.candidateName, offer.role],
  });

  await sendMail({
    to: offer.candidateEmail,
    subject: `Reminder: Offer letter for ${offer.role}`,
    text: `Hi ${offer.candidateName},\n\nThis is a reminder regarding your offer letter for the ${offer.role} position. Please review the offer details.\n\nRegards,\n${offer.companyName}`,
    html: `<p>Hi ${offer.candidateName},</p><p>This is a reminder regarding your offer letter for the <strong>${offer.role}</strong> position.</p><p>Please review the offer details.</p><p>Regards,<br>${offer.companyName}</p>`,
  });

  const updatedOffer = await updateOfferById(offerId, recruiterId, {
    reminderSentAt: new Date(),
  });

  emitOfferEvent(OFFER_EVENTS.REMINDER_SENT, updatedOffer);

  return normalizeOffer(updatedOffer);
};
