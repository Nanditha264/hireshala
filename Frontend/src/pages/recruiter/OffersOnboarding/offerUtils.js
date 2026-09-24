/* ============================================================
   CONSTANTS
   ============================================================ */

export const statusStyles = {
  "Under Review": "text-[#5146F5]",
  "Offer Sent": "text-[#2166E8]",
  Onhold: "text-[#F06418]",
  Accepted: "text-[#00A63C]",
  Rejected: "text-[#EF1B23]",
  Cancelled: "text-[#657995]",
};

export const STATUS_LABELS = {
  UNDER_REVIEW: "Under Review",
  OFFER_SENT: "Offer Sent",
  ON_HOLD: "Onhold",
  ACCEPTED: "Accepted",
  REJECTED: "Rejected",
  CANCELLED: "Cancelled",
};

export const STATUS_MAP = {
  "Under Review": "UNDER_REVIEW",
  "Offer Sent": "OFFER_SENT",
  Accepted: "ACCEPTED",
  Rejected: "REJECTED",
  Onhold: "ON_HOLD",
  Cancelled: "CANCELLED",
};

export const OFFER_TYPE_MAP = {
  Jobs: "JOB",
  Internships: "INTERNSHIP",
};

export const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

export const STATUS_FILTER_OPTIONS = [
  {
    label: "ALL",
    value: "Status",
    className: "font-bold text-[#18253A]",
  },
  {
    label: "Under Review",
    value: "Under Review",
    className: "font-semibold text-[#5146F5]",
  },
  {
    label: "Onhold",
    value: "Onhold",
    className: "font-semibold text-[#F06418]",
  },
  {
    label: "Accepted",
    value: "Accepted",
    className: "font-semibold text-[#00A63C]",
  },
  {
    label: "Rejected",
    value: "Rejected",
    className: "font-semibold text-[#EF1B23]",
  },
  {
    label: "Cancelled",
    value: "Cancelled",
    className: "font-semibold text-[#657995]",
  },
];

export const TYPE_FILTER_OPTIONS = [
  "All",
  "Jobs",
  "Internships",
];

/* ============================================================
   HELPERS
   ============================================================ */

export const statusLabel = (status) => {
  if (typeof status !== "string") {
    return "N/A";
  }

  return STATUS_LABELS[status] || status || "N/A";
};

export const isRecord = (value) =>
  value !== null &&
  typeof value === "object" &&
  !Array.isArray(value);

export const toDisplayValue = (
  value,
  fallback = "N/A"
) => {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return fallback;
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }

  try {
    return JSON.stringify(value);
  } catch {
    return fallback;
  }
};

export const normalizeId = (value) => {
  if (
    value === null ||
    value === undefined
  ) {
    return null;
  }

  const normalized = String(value).trim();

  return normalized || null;
};

export const getOfferId = (offer) =>
  normalizeId(
    offer?.id ??
      offer?._id ??
      offer?.offerId
  );

export const getCandidateId = (offer) =>
  normalizeId(
    offer?.candidateId ??
      offer?.candidate?.id ??
      offer?.candidate?._id
  );

export const extractApiData = (response) =>
  response?.data?.data ??
  response?.data ??
  response;

export const getApiErrorMessage = (
  response,
  fallback
) => {
  const message =
    response?.response?.data?.message ??
    response?.data?.message ??
    response?.message;

  return typeof message === "string" &&
    message.trim()
    ? message
    : fallback;
};

export const toSafeNonNegativeInteger = (
  value,
  fallback = 0
) => {
  const number = Number(value);

  if (
    !Number.isFinite(number) ||
    number < 0
  ) {
    return fallback;
  }

  return Math.floor(number);
};

export const buildOfferParams = ({
  currentPage,
  rowsPerPage,
  debouncedSearch,
  statusFilter,
  typeFilter,
}) => {
  const params = {
    page: Math.max(
      1,
      Math.floor(Number(currentPage) || 1)
    ),
    limit: Math.max(
      1,
      Math.floor(Number(rowsPerPage) || 10)
    ),
    sortBy: "createdAt",
    sortOrder: "desc",
  };

  if (debouncedSearch) {
    params.search = debouncedSearch;
  }

  if (STATUS_MAP[statusFilter]) {
    params.status =
      STATUS_MAP[statusFilter];
  }

  if (OFFER_TYPE_MAP[typeFilter]) {
    params.offerType =
      OFFER_TYPE_MAP[typeFilter];
  }

  return params;
};

export const stripHtmlToText = (html) => {
  if (
    typeof html !== "string" ||
    !html.trim()
  ) {
    return "";
  }

  try {
    const parser = new DOMParser();

    const doc = parser.parseFromString(
      html,
      "text/html"
    );

    return (
      doc.body?.textContent?.trim() || ""
    );
  } catch {
    return html
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
};

export const formatDetailDate = (value) => {
  if (!value) {
    return "N/A";
  }

  if (
    typeof value !== "string" &&
    typeof value !== "number"
  ) {
    return toDisplayValue(value);
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString();
};

export const computePages = (
  apiTotalPages,
  total,
  rowsPerPage
) => {
  if (apiTotalPages > 0) {
    return apiTotalPages;
  }

  return total > 0
    ? Math.ceil(
        total / rowsPerPage
      )
    : 0;
};

export const normalizeOffer = (
  offer,
  index,
  currentPage,
  rowsPerPage
) => {
  const offerId = getOfferId(offer);

  return {
    ...offer,

    id: offerId,

    rowKey:
      offerId ||
      `page-${currentPage}-row-${index}`,

    serialNo:
      (currentPage - 1) *
        rowsPerPage +
      index +
      1,

    name: toDisplayValue(
      offer?.name ??
        offer?.candidateName ??
        offer?.candidate?.name ??
        offer?.candidate?.fullName
    ),

    email: toDisplayValue(
      offer?.email ??
        offer?.candidateEmail ??
        offer?.candidate?.email
    ),

    role: toDisplayValue(
      offer?.role ??
        offer?.jobTitle ??
        offer?.position ??
        offer?.job?.title
    ),

    department: toDisplayValue(
      offer?.department ??
        offer?.job?.department
    ),

    compensation: toDisplayValue(
      offer?.displayCompensation ??
        offer?.compensation ??
        offer?.salary ??
        offer?.ctc ??
        offer?.stipend
    ),

    compensationAmount:
      offer?.compensation ??
      offer?.salary ??
      offer?.ctc ??
      offer?.stipend,

    status: statusLabel(
      offer?.status
    ),

    doj: toDisplayValue(
      offer?.targetDoj ??
        offer?.targetDOJ ??
        offer?.doj
    ),

    candidateId:
      getCandidateId(offer),
  };
};