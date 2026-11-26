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


export const updateLaunchpadApplicationReviewStatus = async (
  applicationId,
  reviewStatus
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

  return enrollmentRepository.getLaunchpadEnrollments({
    page: parsedPage,
    limit: parsedLimit,
    search: search.trim(),
    status,
    companyId,
    sortBy,
    sortOrder,
  });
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

  return enrollment;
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
