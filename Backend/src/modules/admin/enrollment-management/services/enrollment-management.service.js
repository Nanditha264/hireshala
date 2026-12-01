import crypto from "crypto";
import Razorpay from "razorpay";
import env from "../../../../config/env.config.js";
import ApiError from "../../../../utils/apiError.util.js";
import LaunchpadEnrollmentCounter from "../models/launchpadEnrollmentCounter.model.js";
import enrollmentRepository from "../repositories/enrollment-management.repository.js";
import { Parser } from "json2csv";
import {
  getEnrollmentStats,
  findEnrollments,
} from "../repositories/enrollment-management.repository.js";
import Refund from "../models/refund.model.js";
import InternshipEnrollment from "../models/internship-enrollment.model.js";
import Candidate from "../../../candidate/models/candidate.model.js";
import User from "../../../auth/models/user.model.js";
import Payment from "../../../payment/models/payment.model.js";

const isRazorpayConfigured = Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

const getRazorpayInstance = () => {
  if (!isRazorpayConfigured) return null;
  return new Razorpay({
    key_id: env.RAZORPAY_KEY_ID,
    key_secret: env.RAZORPAY_KEY_SECRET,
  });
};


const generateEnrollmentId = async () => {
  const year = new Date().getFullYear();

  const counter =
    await LaunchpadEnrollmentCounter.findOneAndUpdate(
      { year },
      {
        $inc: {
          sequence: 1,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

  if (!counter) {
    throw new ApiError(
      500,
      "Unable to generate enrollment ID."
    );
  }

  if (counter.sequence > 9999) {
    throw new ApiError(
      400,
      `Launchpad enrollment limit reached for ${year}`
    );
  }

  const sequence = String(counter.sequence).padStart(4, "0");



  return `LPE-${year}-${sequence}`;
};

export const createLaunchpadEnrollment = async (applicationId) => {
  const application =
    await enrollmentRepository.findApplicationById(applicationId);

  if (!application) {
    throw new ApiError(
      404,
      "Corporate Launchpad application not found."
    );
  }

  if (
    application.applicationStatus !== "SUBMITTED" ||
    application.reviewStatus !== "ACCEPTED"
  ) {
    throw new ApiError(
      400,
      "Only accepted Corporate Launchpad applications can be enrolled."
    );
  }

  const existingEnrollment =
    await enrollmentRepository.findEnrollmentByApplicationId(
      applicationId
    );

  if (existingEnrollment) {
    throw new ApiError(
      409,
      "Enrollment already exists for this application."
    );

  }

  const enrollmentId = await generateEnrollmentId();

  const enrollmentData = {
    enrollmentId,
    candidateId: application.candidateId,
    applicationId: application._id,
    companyId: null,
    status: "PENDING",
    startDate: null,
    completedAt: null,
  };

  return enrollmentRepository.createLaunchpadEnrollment(
    enrollmentData
  );
};


const DEFAULT_TOTAL_PROGRAM_FEE = 120000;
const DEFAULT_PORTAL_REG_FEE = 1000;

const isVerifiedPaymentEntry = (payment) => {
  if (!payment) return false;
  if (payment.isOffline === false) return true;
  const status = String(payment.verification || "Verified — Receipt confirmed")
    .trim()
    .toLowerCase();
  return status.startsWith("verified");
};

export const enrichLaunchpadEnrollment = (enrollment) => {
  if (!enrollment) return enrollment;

  const totalFee = Number(enrollment.totalFee) > 0 ? Number(enrollment.totalFee) : DEFAULT_TOTAL_PROGRAM_FEE;
  const storedPayments = Array.isArray(enrollment.payments) ? enrollment.payments : [];
  const portalPaymentDocs = Array.isArray(enrollment.portalPayments) ? enrollment.portalPayments : [];

  const hasStoredPortalEntry = storedPayments.some((p) => p && p.isOffline === false);

  let portalEntries = [];
  if (portalPaymentDocs.length > 0 && !hasStoredPortalEntry) {
    portalEntries = portalPaymentDocs.map((p) => ({
      _id: p._id,
      date: p.paymentDate || p.createdAt || enrollment.createdAt || new Date(),
      amount: Number(p.amount) || DEFAULT_PORTAL_REG_FEE,
      mode: p.transactionMode || "Portal Online",
      account: "Portal Gateway",
      verification: "Verified — Receipt confirmed",
      reference: p.razorpayPaymentId || p.transactionId || p.razorpayOrderId || enrollment.enrollmentId || "PORTAL-REG",
      remarks: "Initial registration fee paid on portal",
      recordedBy: "Portal System",
      isOffline: false,
    }));
  } else if (!hasStoredPortalEntry) {
    portalEntries = [
      {
        date: enrollment.createdAt || new Date(),
        amount: DEFAULT_PORTAL_REG_FEE,
        mode: "Portal Online",
        account: "Portal Gateway",
        verification: "Verified — Receipt confirmed",
        reference: enrollment.enrollmentId || "PORTAL-REG",
        remarks: "Initial registration fee paid on portal",
        recordedBy: "Portal System",
        isOffline: false,
      },
    ];
  }

  const normalizedStored = storedPayments.map((p) => {
    const isOffline = p.isOffline !== false;
    return {
      _id: p._id,
      date: p.date || p.createdAt || enrollment.createdAt || new Date(),
      amount: Number(p.amount) || 0,
      mode: p.mode || (isOffline ? "Offline" : "Portal Online"),
      account: p.account || (isOffline ? "Company Bank Account" : "Portal Gateway"),
      verification: p.verification || "Verified — Receipt confirmed",
      reference: p.reference || "—",
      remarks: p.remarks || "",
      recordedBy: p.recordedBy || "Admin",
      isOffline,
    };
  });

  const payments = [...portalEntries, ...normalizedStored].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const portalPaid = payments
    .filter((p) => !p.isOffline)
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const offlinePaid = payments
    .filter((p) => p.isOffline && isVerifiedPaymentEntry(p))
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalPaid = portalPaid + offlinePaid;
  const remainingDue = Math.max(0, totalFee - totalPaid);

  const verifiedOfflineEntries = payments.filter(
    (p) => p.isOffline && isVerifiedPaymentEntry(p)
  );
  const lastOfflinePayment = verifiedOfflineEntries.length
    ? verifiedOfflineEntries[verifiedOfflineEntries.length - 1]
    : null;
  const latestPaymentMode = lastOfflinePayment
    ? lastOfflinePayment.mode
    : payments.find((p) => !p.isOffline)?.mode || payments[0]?.mode || "Portal Online";
  const portalEntry = payments.find((p) => !p.isOffline);
  const portalTxnId = portalEntry?.reference || enrollment.enrollmentId || "—";

  const { portalPayments: _omitPortalPayments, ...rest } = enrollment;

  return {
    ...rest,
    totalFee,
    portalPaid,
    offlinePaid,
    totalPaid,
    remainingDue,
    lastOfflinePayment,
    latestPaymentMode,
    portalTxnId,
    payments,
  };
};

export const updateLaunchpadApplicationReviewStatus = async (
  applicationId,
  reviewStatus,
  rejectionReason = ""
) => {
  const application =
    await enrollmentRepository.findApplicationById(applicationId);

  if (!application) {
    throw new ApiError(
      404,
      "Corporate Launchpad application not found."
    );
  }

  if (application.applicationStatus !== "SUBMITTED") {
    throw new ApiError(
      400,
      "Only submitted applications can be reviewed."
    );
  }

  if (!["ACCEPTED", "REJECTED"].includes(reviewStatus)) {
    throw new ApiError(
      400,
      "Invalid review status."
    );
  }

  const updatedApplication =
    await enrollmentRepository.updateApplicationReviewStatus(
      applicationId,
      reviewStatus
    );

  if (reviewStatus === "ACCEPTED") {
    // If enrollment already exists (created on payment), just activate it
    const existingEnrollment =
      await enrollmentRepository.findEnrollmentByApplicationId(applicationId);

    if (existingEnrollment) {
      // Start the 60-day countdown from approval
      await enrollmentRepository.activateLaunchpadEnrollment(existingEnrollment._id);
    } else {
      // Legacy flow: create enrollment now
      await createLaunchpadEnrollment(applicationId);
    }
  } else if (reviewStatus === "REJECTED") {
    await enrollmentRepository.updateLaunchpadEnrollmentStatusByApplicationId(
      applicationId,
      {
        status: "REJECTED",
        rejectionReason: rejectionReason || "",
      }
    );
  }

  return updatedApplication;
};

export const getLaunchpadEnrollmentStats = async () => {
  return enrollmentRepository.getLaunchpadEnrollmentStats();
};



export const getLaunchpadEnrollments = async ({
  page = 1,
  limit = 10,
  search = "",
  status,
  companyId,
  sortBy = "createdAt",
  sortOrder = "desc",
}) => {
  const parsedPage = Number(page);
  const parsedLimit = Number(limit);

  if (
    !Number.isInteger(parsedPage) ||
    parsedPage < 1
  ) {
    throw new ApiError(400, "Invalid page number.");
  }

  if (
    !Number.isInteger(parsedLimit) ||
    parsedLimit < 1 ||
    parsedLimit > 100
  ) {
    throw new ApiError(
      400,
      "Limit must be between 1 and 100."
    );
  }

  const allowedStatuses = [
    "PENDING",
    "ONGOING",
    "COMPLETED",
    "ONBOARDED",
    "REJECTED",
  ];

  if (status && !allowedStatuses.includes(status)) {
    throw new ApiError(400, "Invalid enrollment status.");
  }

  const allowedSortFields = [
    "createdAt",
    "enrollmentId",
    "startDate",
    "status",
  ];

  if (!allowedSortFields.includes(sortBy)) {
    throw new ApiError(400, "Invalid sort field.");
  }

  if (!["asc", "desc"].includes(sortOrder)) {
    throw new ApiError(
      400,
      "Sort order must be either asc or desc."
    );
  }

  const result = await enrollmentRepository.getLaunchpadEnrollments({
    page: parsedPage,
    limit: parsedLimit,
    search: search.trim(),
    status,
    companyId,
    sortBy,
    sortOrder,
  });

  return {
    ...result,
    enrollments: (result?.enrollments || []).map(enrichLaunchpadEnrollment),
  };
};

export const getLaunchpadEnrollmentProfile = async (enrollmentId) => {
  if (!enrollmentId?.trim()) {
    throw new ApiError(
      400,
      "Enrollment ID is required."
    );
  }

  const enrollment =
    await enrollmentRepository.findLaunchpadEnrollmentById(
      enrollmentId.trim()
    );

  if (!enrollment) {
    throw new ApiError(
      404,
      "Corporate Launchpad enrollment not found."
    );
  }

  return enrichLaunchpadEnrollment(enrollment);
};

const requireLaunchpadDoc = async (enrollmentId) => {
  if (!enrollmentId?.trim()) {
    throw new ApiError(400, "Enrollment ID is required.");
  }
  const doc = await enrollmentRepository.findLaunchpadEnrollmentDocById(
    enrollmentId.trim()
  );
  if (!doc) {
    throw new ApiError(404, "Corporate Launchpad enrollment not found.");
  }
  return doc;
};

const findOfflinePaymentEntry = (doc, paymentId, actionVerb) => {
  if (!paymentId?.trim()) {
    throw new ApiError(400, "Payment ID is required.");
  }
  const index = (doc.payments || []).findIndex(
    (p) => String(p._id || p.id) === String(paymentId.trim())
  );
  if (index === -1) {
    throw new ApiError(404, "Payment record not found.");
  }
  const entry = doc.payments[index];
  if (entry.isOffline === false) {
    throw new ApiError(400, `Portal registration payment cannot be ${actionVerb}.`);
  }
  return { entry, index };
};

const validateAndParseOfflinePayment = (
  {
    amount,
    date,
    mode,
    account,
    verification = "Verified — Receipt confirmed",
    reference = "",
    remarks = "",
  },
  maxBalance,
  defaultRemarks = ""
) => {
  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new ApiError(400, "Payment amount must be greater than 0.");
  }
  const isVerified = isVerifiedPaymentEntry({ verification, isOffline: true });
  if (isVerified && numericAmount > maxBalance) {
    throw new ApiError(
      400,
      `Amount cannot exceed remaining balance of ₹${maxBalance.toLocaleString("en-IN")}.`
    );
  }
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new ApiError(400, "Invalid payment date.");
  }
  return {
    isVerified,
    parsedDate,
    normalized: {
      date: parsedDate,
      amount: numericAmount,
      mode: String(mode).trim(),
      account: String(account).trim(),
      verification: String(verification).trim(),
      reference: String(reference || "").trim() || "—",
      remarks: String(remarks || "").trim() || defaultRemarks,
    },
  };
};

export const updateLaunchpadEnrollmentStatus = async (
  enrollmentId,
  { status, rejectionReason = "" }
) => {
  const doc = await requireLaunchpadDoc(enrollmentId);
  const updateSet = { status };

  if (status === "ONGOING") {
    updateSet.startDate = doc.startDate || new Date();
    updateSet.rejectionReason = "";
    if (doc.applicationId) {
      await enrollmentRepository.updateApplicationReviewStatus(
        doc.applicationId,
        "ACCEPTED"
      );
    }
  } else if (status === "REJECTED") {
    updateSet.rejectionReason = rejectionReason || "";
    if (doc.applicationId) {
      await enrollmentRepository.updateApplicationReviewStatus(
        doc.applicationId,
        "REJECTED"
      );
    }
  } else if (status === "COMPLETED" || status === "ONBOARDED") {
    updateSet.completedAt = doc.completedAt || new Date();
  } else if (status === "PENDING") {
    updateSet.rejectionReason = "";
    updateSet.startDate = null;
    updateSet.completedAt = null;
    if (doc.applicationId) {
      await enrollmentRepository.updateApplicationReviewStatus(
        doc.applicationId,
        "UNDER_REVIEW"
      );
    }
  }

  await enrollmentRepository.updateLaunchpadEnrollmentById(doc._id, updateSet);

  return getLaunchpadEnrollmentProfile(doc.enrollmentId || enrollmentId.trim());
};

const syncEnrollmentStatusAfterPaymentChange = (
  doc,
  totalPaid,
  totalFee,
  paymentDate
) => {
  if (totalPaid >= totalFee) {
    if (doc.status === "ONGOING") {
      doc.status = "COMPLETED";
      doc.completedAt = doc.completedAt || paymentDate || new Date();
    }
  } else if (doc.status === "COMPLETED") {
    doc.status = "ONGOING";
    doc.completedAt = null;
    doc.startDate = doc.startDate || new Date();
  }
};

export const recordLaunchpadOfflinePayment = async (
  enrollmentId,
  payload,
  recordedBy = "Admin"
) => {
  const doc = await requireLaunchpadDoc(enrollmentId);

  if (doc.status === "PENDING") {
    throw new ApiError(
      400,
      "Enrollment must be approved before recording offline payments."
    );
  }
  if (doc.status === "REJECTED") {
    throw new ApiError(
      400,
      "Cannot record payment for a rejected enrollment."
    );
  }

  const profile = await getLaunchpadEnrollmentProfile(
    doc.enrollmentId || enrollmentId.trim()
  );
  const { isVerified, parsedDate, normalized } = validateAndParseOfflinePayment(
    payload,
    profile.remainingDue,
    "Offline payment recorded by admin"
  );

  doc.payments.push({
    ...normalized,
    recordedBy: recordedBy || "Admin",
    isOffline: true,
  });

  const newTotalPaid =
    profile.totalPaid + (isVerified ? normalized.amount : 0);
  syncEnrollmentStatusAfterPaymentChange(
    doc,
    newTotalPaid,
    profile.totalFee,
    parsedDate
  );

  await doc.save();

  return getLaunchpadEnrollmentProfile(doc.enrollmentId || enrollmentId.trim());
};

export const updateLaunchpadOfflinePayment = async (
  enrollmentId,
  paymentId,
  payload,
  recordedBy = "Admin"
) => {
  const doc = await requireLaunchpadDoc(enrollmentId);
  const { entry } = findOfflinePaymentEntry(doc, paymentId, "modified");

  const profile = await getLaunchpadEnrollmentProfile(
    doc.enrollmentId || enrollmentId.trim()
  );
  const previousVerifiedAmount = isVerifiedPaymentEntry(entry)
    ? Number(entry.amount) || 0
    : 0;
  const effectiveBalance = profile.remainingDue + previousVerifiedAmount;

  const { isVerified, parsedDate, normalized } = validateAndParseOfflinePayment(
    payload,
    effectiveBalance,
    ""
  );

  Object.assign(entry, normalized, {
    recordedBy: entry.recordedBy || recordedBy || "Admin",
  });

  const newTotalPaid =
    profile.totalPaid -
    previousVerifiedAmount +
    (isVerified ? normalized.amount : 0);
  syncEnrollmentStatusAfterPaymentChange(
    doc,
    newTotalPaid,
    profile.totalFee,
    parsedDate
  );

  await doc.save();

  return getLaunchpadEnrollmentProfile(doc.enrollmentId || enrollmentId.trim());
};

export const deleteLaunchpadOfflinePayment = async (
  enrollmentId,
  paymentId
) => {
  const doc = await requireLaunchpadDoc(enrollmentId);
  const { entry, index } = findOfflinePaymentEntry(doc, paymentId, "deleted");

  const profile = await getLaunchpadEnrollmentProfile(
    doc.enrollmentId || enrollmentId.trim()
  );
  const removedVerifiedAmount = isVerifiedPaymentEntry(entry)
    ? Number(entry.amount) || 0
    : 0;

  doc.payments.splice(index, 1);

  const newTotalPaid = Math.max(0, profile.totalPaid - removedVerifiedAmount);
  syncEnrollmentStatusAfterPaymentChange(
    doc,
    newTotalPaid,
    profile.totalFee,
    null
  );

  await doc.save();

  return getLaunchpadEnrollmentProfile(doc.enrollmentId || enrollmentId.trim());
};


// internship

const formatEnrollmentFields = (enrollment) => {
  const candidate = enrollment.candidateId;
  const name = candidate ? `${candidate.firstName} ${candidate.lastName}` : "N/A";
  const email = candidate?.userId?.email || "N/A";
  const phone = candidate?.personal?.contactNumber || "N/A";

  let displayStatus = enrollment.status || "PENDING";
  if (displayStatus === "ONGOING") displayStatus = "Ongoing Internship";
  else if (displayStatus === "RUNNING") displayStatus = "Running Internship";
  else if (displayStatus === "PENDING") displayStatus = "Pending";
  else if (displayStatus === "COMPLETED") displayStatus = "Completed";

  const days = enrollment.timeCycle || 0;
  const timeCycle = `${days.toString().padStart(2, "0")} Days`;

  return {
    name,
    email,
    phone,
    status: displayStatus,
    timeCycle,
  };
};

export const getEnrollmentStatsService = async () => {
  return await getEnrollmentStats();
};

export const getEnrollmentsService = async ({
  search,
  status,
  page = 1,
  limit = 10,
}) => {
  const { enrollments, totalRecords } = await findEnrollments({
    search,
    status,
    page,
    limit,
  });

  const totalPages = Math.ceil(totalRecords / limit);

  const formattedStudents = enrollments.map((enrollment, index) => {
    const formatted = formatEnrollmentFields(enrollment);
    return {
      sNo: (page - 1) * limit + index + 1,
      id: enrollment._id,
      ...formatted,
    };
  });

  return {
    students: formattedStudents,
    pagination: {
      currentPage: page,
      limit,
      totalRecords,
      totalPages,
    },
  };
};

export const exportEnrollmentsCsvService = async ({ search, status }) => {
  // Query all matching enrollments (no pagination limits)
  const { enrollments } = await findEnrollments({
    search,
    status,
  });

  const flatData = enrollments.map((enrollment, index) => {
    const formatted = formatEnrollmentFields(enrollment);
    return {
      "S.No.": index + 1,
      Name: formatted.name,
      Email: formatted.email,
      Phone: formatted.phone,
      Status: formatted.status,
      "Time Cycle": formatted.timeCycle,
    };
  });

  const parser = new Parser({
    fields: ["S.No.", "Name", "Email", "Phone", "Status", "Time Cycle"],
  });

  return parser.parse(flatData);
};

export const syncRefundRequests = async () => {
  const eligibleEnrollments = await InternshipEnrollment.find({
    timeCycle: { $gte: 30 },
  }).populate("candidateId");

  for (const enrollment of eligibleEnrollments) {
    if (!enrollment.candidateId) continue;

    const existingRefund = await Refund.findOne({ enrollmentId: enrollment._id });
    if (existingRefund) continue;

    const candidateUserId = enrollment.candidateId.userId;
    if (!candidateUserId) continue;

    const payment = await Payment.findOne({
      userId: candidateUserId,
      moduleType: "InternshipProgram",
      paymentStatus: "SUCCESS",
    });

    if (!payment || !payment.razorpayOrderId) {
      continue;
    }

    const amount = payment.amount;
    const orderId = payment.razorpayOrderId;
    const count = await Refund.countDocuments();
    const requestId = `REF${String(count + 10001)}_${Date.now().toString().slice(-4)}`;

    try {
      await Refund.create({
        requestId,
        candidateId: enrollment.candidateId._id,
        enrollmentId: enrollment._id,
        orderId,
        programName: "Premium Internship Program",
        amount,
        reason: "30 days cycle completed",
        status: "PENDING",
        requestedOn: new Date(),
      });
    } catch (err) {
      if (err.code !== 11000) {
        console.error("Error creating refund request during sync:", err);
      }
    }
  }
};

export const getRefundsService = async ({
  search,
  status,
  page = 1,
  limit = 10,
}) => {
  const query = {};

  if (status) {
    query.status = status.toUpperCase();
  }

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const candidates = await Candidate.find({
      $or: [
        { firstName: { $regex: escapedSearch, $options: "i" } },
        { lastName: { $regex: escapedSearch, $options: "i" } },
      ],
    }).select("_id");
    
    const candidateIds = candidates.map((c) => c._id);
    
    const users = await User.find({
      email: { $regex: escapedSearch, $options: "i" },
    }).select("_id");
    
    if (users.length > 0) {
      const candidatesByEmail = await Candidate.find({
        userId: { $in: users.map((u) => u._id) },
      }).select("_id");
      candidatesByEmail.forEach((c) => {
        if (!candidateIds.some(id => id.toString() === c._id.toString())) {
          candidateIds.push(c._id);
        }
      });
    }

    query.$or = [
      { requestId: { $regex: escapedSearch, $options: "i" } },
      { orderId: { $regex: escapedSearch, $options: "i" } },
      { candidateId: { $in: candidateIds } },
    ];
  }

  const skip = (page - 1) * limit;

  const [refunds, totalRecords] = await Promise.all([
    Refund.find(query)
      .populate({
        path: "candidateId",
        populate: {
          path: "userId",
          select: "email",
        },
      })
      .sort({ requestedOn: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Refund.countDocuments(query),
  ]);

  const totalPages = Math.ceil(totalRecords / limit);

  const formattedRefunds = refunds.map((refund) => {
    const candidate = refund.candidateId;
    const name = candidate ? `${candidate.firstName} ${candidate.lastName}` : "N/A";
    const email = candidate?.userId?.email || "N/A";
    
    return {
      id: refund._id,
      requestId: refund.requestId,
      userDetails: {
        name,
        email,
      },
      orderDetails: {
        orderId: refund.orderId,
        programName: refund.programName,
      },
      amount: refund.amount,
      reason: refund.reason,
      requestedOn: refund.requestedOn,
      status: refund.status,
    };
  });

  return {
    refunds: formattedRefunds,
    pagination: {
      currentPage: page,
      limit,
      totalRecords,
      totalPages,
    },
  };
};

export const getRefundStatsService = async () => {
  const [totalRefundRequests, approvedRefunds, pendingRequests, rejectedRefunds] = await Promise.all([
    Refund.countDocuments(),
    Refund.countDocuments({ status: "APPROVED" }),
    Refund.countDocuments({ status: "PENDING" }),
    Refund.countDocuments({ status: "REJECTED" }),
  ]);

  return {
    totalRefundRequests,
    approvedRefunds,
    pendingRequests,
    rejectedRefunds,
  };
};

export const updateRefundStatusService = async (refundId, status) => {
  const allowedStatuses = ["PENDING", "APPROVED", "REJECTED"];
  const normalizedStatus = status.toUpperCase();

  if (!allowedStatuses.includes(normalizedStatus)) {
    throw new ApiError(400, "Invalid status. Allowed values are PENDING, APPROVED, REJECTED.");
  }

  const refund = await Refund.findById(refundId);
  if (!refund) {
    throw new ApiError(404, "Refund request not found.");
  }

  if (refund.status === "APPROVED") {
    throw new ApiError(400, "Refund request has already been approved.");
  }

  if (refund.status === "REJECTED" && normalizedStatus === "REJECTED") {
    throw new ApiError(400, "Refund request is already rejected.");
  }

  if (normalizedStatus === "APPROVED") {
    // Look up the underlying successful payment
    const payment = await Payment.findOne({
      $or: [
        { razorpayOrderId: refund.orderId },
        { enrollmentId: refund.enrollmentId },
        { candidateId: refund.candidateId },
      ],
      paymentStatus: "SUCCESS",
    });

    const razorpay = getRazorpayInstance();
    if (razorpay && payment?.razorpayPaymentId) {
      try {
        const gatewayRefund = await razorpay.payments.refund(payment.razorpayPaymentId, {
          amount: Math.round(refund.amount * 100),
          notes: {
            refundRequestId: refund.requestId,
            orderId: refund.orderId,
            enrollmentId: String(refund.enrollmentId),
          },
        });
        refund.gatewayRefundId = gatewayRefund.id;
        refund.status = "APPROVED";
        refund.processedAt = new Date();
      } catch (gatewayErr) {
        refund.status = "FAILED";
        refund.failureReason = gatewayErr.message;
        await refund.save();
        throw new ApiError(502, `Payment gateway refund failed: ${gatewayErr.message}`);
      }
    } else {
      // Test environment or offline payment
      refund.gatewayRefundId = `MANUAL_REFUND_${Date.now()}`;
      refund.status = "APPROVED";
      refund.processedAt = new Date();
    }
  } else {
    refund.status = normalizedStatus;
  }

  await refund.save();
  return refund;
};

export const getInternshipEnrollmentProfileService = async (enrollmentId) => {
  const enrollment = await InternshipEnrollment.findById(enrollmentId)
    .populate({
      path: "candidateId",
      populate: {
        path: "userId",
        select: "-password",
      },
    })
    .populate("companyId")
    .populate("internshipId");

  if (!enrollment) {
    throw new ApiError(404, "Internship enrollment not found.");
  }

  return enrollment;
};

export default {
  createLaunchpadEnrollment,
  updateLaunchpadApplicationReviewStatus,
  getLaunchpadEnrollmentStats,
  getLaunchpadEnrollments,
  getLaunchpadEnrollmentProfile,
  syncRefundRequests,
  getRefundsService,
  getRefundStatsService,
  updateRefundStatusService,
  getInternshipEnrollmentProfileService,
};
