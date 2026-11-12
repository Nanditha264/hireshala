import {
  getPaymentStats,
  findPayments,
  findPaymentsCursor,
  findPaymentById,
  getPaymentTrends,
  getPaymentSummary
} from "../repositories/payment-management.repository.js";
import ApiError from "../../../../utils/apiError.util.js";

/**
 * Format date to standard UI display format: YYYY-MM-DD HH:MM AM/PM
 */
const formatDate = (date) => {
  if (!date) return "N/A";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "N/A";
  
  const pad = (n) => String(n).padStart(2, "0");
  
  const year = d.getFullYear();
  const month = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  
  let hours = d.getHours();
  const minutes = pad(d.getMinutes());
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours || 12; // the hour '0' should be '12'
  const hoursStr = pad(hours);

  return `${year}-${month}-${day} ${hoursStr}:${minutes} ${ampm}`;
};

/**
 * Maps DB paymentStatus to UI display string
 */
const mapStatusToUi = (status) => {
  if (status === "SUCCESS") return "Payment Done";
  if (status === "FAILED") return "Failed";
  return "Pending";
};

/**
 * Format a single payment document for UI consistency
 */
const formatPayment = (payment, index = 0) => {
  return {
    id: payment._id,
    sNo: index + 1,
    uniqueId: payment.uniqueId || `TXN${1000 + (index % 1000)}`,
    transactionId: payment.transactionId || payment.razorpayPaymentId || "N/A",
    transactionMode: payment.transactionMode || "UPI",
    name: payment.payerName || "N/A",
    email: payment.payerEmail || "N/A",
    mobile: payment.payerMobile || "N/A",
    paymentDate: payment.paymentDate ? formatDate(payment.paymentDate) : formatDate(payment.createdAt),
    enrollmentType: payment.enrollmentType || payment.moduleType || "N/A",
    amount: payment.amount,
    currency: payment.currency || "INR",
    status: mapStatusToUi(payment.paymentStatus)
  };
};

/**
 * Get dashboard stats
 */
export const getStatsService = async () => {
  return await getPaymentStats();
};

export const getPaymentSummaryService = async () => {
  return await getPaymentSummary();
};

export const getPaymentTrendsService = async (months = 6) => {
  return await getPaymentTrends(months);
};

/**
 * Get paginated list of payments
 */
export const getPaymentsService = async ({ search, status, moduleType, startDate, endDate, page = 1, limit = 10 }) => {
  const { payments, totalRecords } = await findPayments({
    search,
    status,
    moduleType,
    startDate,
    endDate,
    page,
    limit
  });

  const totalPages = Math.ceil(totalRecords / limit);

  // Map database entries to UI objects, offset by the current page skip for display index
  const offset = (page - 1) * limit;
  const formattedPayments = payments.map((payment, idx) => formatPayment(payment, offset + idx));

  return {
    payments: formattedPayments,
    pagination: {
      currentPage: page,
      limit,
      totalRecords,
      totalPages
    }
  };
};

/**
 * Get individual payment details by ID
 */
export const getPaymentByIdService = async (id) => {
  const payment = await findPaymentById(id);
  if (!payment) {
    throw new ApiError(404, "Payment transaction record not found.");
  }
  return formatPayment(payment);
};

/**
 * Export payment list matching search query and filters as a CSV directly written to a response stream
 */
export const exportPaymentsCsvService = async ({ search, status, moduleType, startDate, endDate, writable }) => {
  const cursor = findPaymentsCursor({ search, status, moduleType, startDate, endDate });
  
  const headers = [
    "S.No",
    "Unique ID",
    "Transaction ID",
    "Transaction Mode",
    "Name",
    "Email ID",
    "Mobile",
    "Time/Date",
    "Enrollment",
    "Amount",
    "Status"
  ];

  const escapeCsvValue = (val) => {
    if (val === null || val === undefined) return "";
    const str = String(val);
    if (str.includes(",") || str.includes("\"") || str.includes("\n") || str.includes("\r")) {
      return `"${str.replaceAll('"', '""')}"`;
    }
    return str;
  };

  // Write headers
  writable.write(headers.join(",") + "\n");

  let index = 0;
  for (let payment = await cursor.next(); payment != null; payment = await cursor.next()) {
    const formatted = formatPayment(payment, index);
    const row = [
      formatted.sNo,
      formatted.uniqueId,
      formatted.transactionId,
      formatted.transactionMode,
      formatted.name,
      formatted.email,
      formatted.mobile,
      formatted.paymentDate,
      formatted.enrollmentType,
      `${formatted.currency} ${formatted.amount}`,
      formatted.status
    ].map(escapeCsvValue).join(",");

    writable.write(row + "\n");
    index += 1;
  }
};

/**
 * Generate a beautifully formatted plain text receipt for printing/downloading
 */
export const downloadReceiptService = async (id) => {
  const payment = await findPaymentById(id);
  if (!payment) {
    throw new ApiError(404, "Payment transaction record not found.");
  }

  const formatted = formatPayment(payment);
  const amountVal = typeof formatted.amount === "number" ? formatted.amount : (Number(formatted.amount) || 0);
  
  return `
==================================================
              HIRESHALA PAYMENT RECEIPT
==================================================
Receipt ID      : ${formatted.uniqueId}
Transaction ID  : ${formatted.transactionId}
Date & Time     : ${formatted.paymentDate}
Payment Mode    : ${formatted.transactionMode.toUpperCase()}
--------------------------------------------------
Name            : ${formatted.name}
Email ID        : ${formatted.email}
Mobile Number   : ${formatted.mobile}
--------------------------------------------------
Enrollment type : ${formatted.enrollmentType}
Amount Paid     : ${formatted.currency} ${amountVal.toLocaleString("en-IN")}.00
Payment Status  : ${formatted.status.toUpperCase()}
==================================================
Thank you for choosing HireShala!
==================================================
`;
};
