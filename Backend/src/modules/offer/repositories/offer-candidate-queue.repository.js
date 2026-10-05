import Application, { Status as ApplicationStatus } from "../../application/models/application.model.js";
import Candidate from "../../candidate/models/candidate.model.js";
import Internship from "../../internship/models/internship.model.js";
import Job from "../../job/models/job.model.js";
import { findRecruiterByUserId } from "../../recruiter/repositories/recruiter.repository.js";
import { COMPENSATION_TYPES, OFFER_STATUSES, OFFER_TYPES } from "../models/offer.model.js";

// Build rows for the Offers UI before an Offer document exists. The posting
// belongs to the recruiter's profile, whereas offers are owned by their User id.
export const findShortlistedOfferCandidates = async (recruiterUserId) => {
  const recruiter = await findRecruiterByUserId(recruiterUserId);
  if (!recruiter) return [];

  const [jobs, internships] = await Promise.all([
    Job.find({ recruiterId: recruiter._id })
      .select("title department package")
      .lean(),
    Internship.find({ recruiterId: recruiter._id })
      .select("title department stipend")
      .lean(),
  ]);

  const jobIds = jobs.map((job) => job._id);
  const internshipIds = internships.map((internship) => internship._id);
  if (!jobIds.length && !internshipIds.length) return [];

  const applications = await Application.find({
    // The UI offers queue includes candidates who are shortlisted or whose
    // interview is scheduled. Both are offer-review candidates in this flow.
    status: { $in: [ApplicationStatus.SHORTLISTED, ApplicationStatus.INTERVIEW_SCHEDULED] },
    $or: [
      ...(jobIds.length ? [{ applicationType: OFFER_TYPES.JOB, jobId: { $in: jobIds } }] : []),
      ...(internshipIds.length ? [{ applicationType: OFFER_TYPES.INTERNSHIP, internshipId: { $in: internshipIds } }] : []),
    ],
  })
    .populate("candidateId", "email")
    .lean();

  const candidateUserIds = applications.map((application) => application.candidateId?._id).filter(Boolean);
  const profiles = await Candidate.find({ userId: { $in: candidateUserIds } })
    .select("userId firstName lastName personal.whatsappNumber personal.contactNumber")
    .lean();
  const profilesByUserId = new Map(profiles.map((profile) => [String(profile.userId), profile]));
  const jobsById = new Map(jobs.map((job) => [String(job._id), job]));
  const internshipsById = new Map(internships.map((internship) => [String(internship._id), internship]));

  return applications.map((application) => {
    const candidate = application.candidateId;
    const profile = profilesByUserId.get(String(candidate?._id));
    const isJob = application.applicationType === OFFER_TYPES.JOB;
    const posting = isJob
      ? jobsById.get(String(application.jobId))
      : internshipsById.get(String(application.internshipId));

    return {
      // Prefix prevents this UI-only queue row from being confused with a real Offer id.
      _id: `application:${application._id}`,
      applicationId: application._id,
      isOfferDraft: true,
      offerType: application.applicationType,
      candidateId: candidate?._id,
      candidateName: [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") || candidate?.email,
      candidateEmail: candidate?.email || "",
      candidateWhatsAppNumber: profile?.personal?.whatsappNumber || profile?.personal?.contactNumber || null,
      jobId: isJob ? application.jobId : null,
      internshipId: isJob ? null : application.internshipId,
      role: posting?.title || "",
      department: posting?.department || "",
      compensation: isJob ? posting?.package?.maxCTC ?? posting?.package?.minCTC ?? 0 : posting?.stipend?.max ?? posting?.stipend?.min ?? 0,
      compensationType: isJob ? COMPENSATION_TYPES.LPA : COMPENSATION_TYPES.MONTHLY,
      targetDoj: null,
      status: OFFER_STATUSES.UNDER_REVIEW,
      emailSentAt: null,
      reminderSentAt: null,
      createdAt: application.createdAt,
    };
  });
};
