import { Status } from "../../application/models/application.model.js";
import { JOB_POSTED_BY_TYPES } from "../../job/models/job.model.js";
import { INTERNSHIP_POSTED_BY_TYPES } from "../../internship/models/internship.model.js";

/**
 * Applications in these states are considered selections. This mirrors the
 * recruiter-side "selected" filter in application.repository.js.
 */
export const SELECTION_STATUSES = Object.freeze([
  Status.SELECTED,
  Status.ACCEPTED,
  Status.JOINING_PENDING,
  Status.OFFER_ACCEPTED,
  Status.JOINED,
]);

export const SELECTION_TYPE = Object.freeze({
  INTERNSHIP: "Internship",
  JOB: "Company Job Posting",
  PREMIUM: "Premium Opportunities",
});

export const JOINING_STATUS = Object.freeze({
  SELECTED: "Selected",
  OFFER_RECEIVED: "Offer Received",
  JOINED: "Joined",
  DECLINED: "Not Joined / Declined",
});

export const JOINING_STATUS_BY_APPLICATION_STATUS = Object.freeze({
  [Status.SELECTED]: JOINING_STATUS.SELECTED,
  [Status.ACCEPTED]: JOINING_STATUS.SELECTED,
  [Status.JOINING_PENDING]: JOINING_STATUS.OFFER_RECEIVED,
  [Status.OFFER_ACCEPTED]: JOINING_STATUS.OFFER_RECEIVED,
  [Status.JOINED]: JOINING_STATUS.JOINED,
  [Status.NOT_JOINED]: JOINING_STATUS.DECLINED,
  [Status.OFFER_DECLINED]: JOINING_STATUS.DECLINED,
});

export const WORK_MODE_LABELS = Object.freeze({
  REMOTE: "Remote",
  HYBRID: "Hybrid",
  WORK_FROM_OFFICE: "On-site",
  ONSITE: "On-site",
  ON_SITE: "On-site",
});

export const PREMIUM_POSTED_BY_TYPES = Object.freeze([
  JOB_POSTED_BY_TYPES.MANAGED_BY_HIRESHALA,
  INTERNSHIP_POSTED_BY_TYPES.MANAGED_BY_HIRESHALA,
]);
