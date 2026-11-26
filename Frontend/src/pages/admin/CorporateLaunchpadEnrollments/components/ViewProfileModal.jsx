import { useState, useEffect, useMemo } from "react";
import { X, CalendarDays, Plus, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { reviewLaunchpadApplication, getCorporateLaunchpadEnrollmentProfile } from "../../../../services/admin/corporate-launchpad-enrollments";

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const dateLabel = (dateStr) => {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00`);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
};

const isVerifiedPayment = (v) => {
  if (!v) return false;
  const str = String(v).trim().toLowerCase();
  return str.startsWith("verified");
};

const normalizeStudentStatus = (status) =>
  status === "Registration Completed" ? "Not Approved" : status || "Not Approved";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-normal text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-50";

const labelClass = "text-xs font-normal text-slate-600 block";

export default function ViewProfileModal({
  isOpen,
  onClose,
  student,
  onUpdateStudent,
  onRefresh,
}) {
  const safeStudent = student || {};
  const fee = safeStudent.fee || 120000;

  // Local state for candidate status and payments (Registration Completed is deprecated/removed)
  const normalizedInitialStatus = normalizeStudentStatus(safeStudent.currentStatus);

  const [prevStudentRef, setPrevStudentRef] = useState(null);
  const [currentStatus, setCurrentStatus] = useState(normalizedInitialStatus);
  const [payments, setPayments] = useState(safeStudent.payments || []);

  const [showPayment, setShowPayment] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState(null);
  const [showApproval, setShowApproval] = useState(false);
  const [approval, setApproval] = useState(normalizedInitialStatus);

  const [paymentForm, setPaymentForm] = useState({
    amount: "",
    date: new Date().toISOString().split("T")[0],
    method: "",
    reference: "",
    account: "",
    verification: "Verified — Receipt confirmed",
    remarks: "",
  });
  const [error, setError] = useState("");

  // Sync state cleanly when selected student changes without cascading effect renders
  if (student && student !== prevStudentRef) {
    setPrevStudentRef(student);
    const st = normalizeStudentStatus(student.currentStatus);
    setCurrentStatus(st);
    setApproval(st);
    setPayments(student.payments || []);
    setEditingPaymentId(null);
    setError("");
  }

  // Initial base deposit (e.g. ₹1,000 or ₹1,20,000 for Neha Singh)
  const initialDeposit = useMemo(() => {
    if (!student) return 0;
    if (student.initialPaid !== undefined) return Number(student.initialPaid) || 0;
    if (typeof student.paidAmount === "number") return student.paidAmount;
    const parsed = parseInt(
      String(student.paidAmount || "").replace(/[^0-9]/g, ""),
      10
    );
    return isNaN(parsed) ? 0 : parsed;
  }, [student]);

  // Only verified payments contribute to total received
  const verifiedPaymentsSum = useMemo(() => {
    return payments.reduce(
      (sum, p) =>
        sum + (isVerifiedPayment(p.verification) ? Number(p.amount) || 0 : 0),
      0
    );
  }, [payments]);

  const received = Math.min(fee, initialDeposit + verifiedPaymentsSum);
  const balance = Math.max(0, fee - received);
  const isCompletedBalance =
    Boolean(isOpen && student) &&
    balance === 0 &&
    currentStatus !== "Payment Completed" &&
    currentStatus !== "Onboarded";

  if (isCompletedBalance) {
    setCurrentStatus("Payment Completed");
    setApproval("Payment Completed");
  }

  // Sync parent student record when balance completes without calling local setState inside effect
  useEffect(() => {
    if (!isOpen || !student || balance !== 0) return;
    if (
      student.currentStatus !== "Payment Completed" &&
      student.currentStatus !== "Onboarded" &&
      onUpdateStudent
    ) {
      onUpdateStudent({
        ...student,
        currentStatus: "Payment Completed",
        paymentCompleteDate:
          student.paymentCompleteDate && student.paymentCompleteDate !== "—"
            ? student.paymentCompleteDate
            : new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              }),
      });
    }
  }, [isOpen, balance, onUpdateStudent, student]);

  if (!isOpen || !student) return null;

  const candidateName = student.name || "Aarav Sharma";
  const portalId = student.uniqueId || student.portalId || "HLCP00123";
  const email = student.email || "—";
  const phone = student.phone || "—";
  const role = student.jobRole || student.role || "Software Developer";
  const registrationDate = student.registrationDate || "10 Apr 2026";
  const program = student.program || "Corporate Launchpad";

  const updatePaymentField = (key, value) => {
    setPaymentForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const handleOpenAddPayment = () => {
    setEditingPaymentId(null);
    setPaymentForm({
      amount: "",
      date: new Date().toISOString().split("T")[0],
      method: "",
      reference: "",
      account: "",
      verification: "Verified — Receipt confirmed",
      remarks: "",
    });
    setError("");
    setShowPayment(true);
  };

  const handleEditPayment = (payment) => {
    setEditingPaymentId(payment.id);
    setPaymentForm({
      amount: String(payment.amount),
      date: payment.date || new Date().toISOString().split("T")[0],
      method: payment.method || "",
      reference: payment.reference || "",
      account: payment.account || "",
      verification: payment.verification || "Verified — Receipt confirmed",
      remarks: payment.remarks || "",
    });
    setError("");
    setShowPayment(true);
  };

  const handleDeletePayment = (paymentId) => {
    if (!window.confirm("Are you sure you want to delete this payment record?")) {
      return;
    }
    const updatedPayments = payments.filter((p) => p.id !== paymentId);
    setPayments(updatedPayments);

    // Recompute total received only with verified payments
    const newVerifiedSum = updatedPayments.reduce(
      (sum, p) =>
        sum + (isVerifiedPayment(p.verification) ? Number(p.amount) || 0 : 0),
      0
    );
    const newReceived = Math.min(fee, initialDeposit + newVerifiedSum);
    const newBalance = Math.max(0, fee - newReceived);
    const updatedStatus =
      newBalance > 0 && currentStatus === "Payment Completed"
        ? "Approved/Payment Due"
        : currentStatus;

    if (newBalance > 0 && currentStatus === "Payment Completed") {
      setCurrentStatus("Approved/Payment Due");
      setApproval("Approved/Payment Due");
    }

    if (onUpdateStudent) {
      onUpdateStudent({
        ...student,
        payments: updatedPayments,
        paidAmount: `₹${newReceived.toLocaleString("en-IN")}`,
        currentStatus: updatedStatus,
      });
    }
  };

  const handleSavePayment = (e) => {
    e.preventDefault();
    const amount = Number(paymentForm.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid payment amount.");
      return;
    }

    // When editing an existing payment, available capacity includes the current payment's verified amount
    const existingPayment = editingPaymentId
      ? payments.find((p) => p.id === editingPaymentId)
      : null;
    const existingVerifiedAmount =
      existingPayment && isVerifiedPayment(existingPayment.verification)
        ? Number(existingPayment.amount) || 0
        : 0;
    const effectiveBalance = balance + existingVerifiedAmount;

    if (amount > effectiveBalance) {
      setError(`Amount cannot exceed the balance of ${money(effectiveBalance)}.`);
      return;
    }

    if (!paymentForm.method || !paymentForm.account || !paymentForm.date) {
      setError("Please complete all required fields.");
      return;
    }

    let updatedPayments;
    if (editingPaymentId) {
      updatedPayments = payments.map((p) =>
        p.id === editingPaymentId
          ? {
              ...p,
              amount,
              date: paymentForm.date,
              method: paymentForm.method,
              reference: paymentForm.reference.trim(),
              account: paymentForm.account,
              verification: paymentForm.verification,
              remarks: paymentForm.remarks.trim(),
            }
          : p
      );
    } else {
      const newPayment = {
        id: crypto.randomUUID(),
        amount,
        date: paymentForm.date,
        method: paymentForm.method,
        reference: paymentForm.reference.trim(),
        account: paymentForm.account,
        verification: paymentForm.verification,
        remarks: paymentForm.remarks.trim(),
        recordedBy: "Admin",
      };
      updatedPayments = [...payments, newPayment];
    }

    setPayments(updatedPayments);

    // Recompute total received only with verified payments
    const newVerifiedSum = updatedPayments.reduce(
      (sum, p) =>
        sum + (isVerifiedPayment(p.verification) ? Number(p.amount) || 0 : 0),
      0
    );
    const newReceived = Math.min(fee, initialDeposit + newVerifiedSum);
    const newBalance = Math.max(0, fee - newReceived);
    const isCompleted = newBalance === 0;
    const updatedStatus = isCompleted ? "Payment Completed" : currentStatus;

    if (isCompleted) {
      setCurrentStatus("Payment Completed");
      setApproval("Payment Completed");
    }

    if (onUpdateStudent) {
      onUpdateStudent({
        ...student,
        payments: updatedPayments,
        paidAmount: `₹${newReceived.toLocaleString("en-IN")}`,
        currentStatus: updatedStatus,
        paymentCompleteDate: isCompleted
          ? new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : student.paymentCompleteDate,
      });
    }

    setShowPayment(false);
    setEditingPaymentId(null);
    setPaymentForm({
      amount: "",
      date: new Date().toISOString().split("T")[0],
      method: "",
      reference: "",
      account: "",
      verification: "Verified — Receipt confirmed",
      remarks: "",
    });
  };

  const handleSaveApproval = async (e) => {
    e.preventDefault();

    // Try to get applicationId from already-loaded profile data
    let appId =
      safeStudent.application?._id?.toString?.() ||
      (typeof safeStudent.applicationId === "object"
        ? safeStudent.applicationId?.toString?.()
        : safeStudent.applicationId) ||
      safeStudent.rawBackendData?.applicationId?.toString?.();

    // If not found (profile not yet loaded), fetch on-demand using enrollmentId
    if (!appId && safeStudent.enrollmentId && !String(safeStudent.enrollmentId).startsWith("HLCP")) {
      try {
        const profileRes = await getCorporateLaunchpadEnrollmentProfile(safeStudent.enrollmentId);
        if (profileRes?.success && profileRes?.data) {
          // Backend wraps response as { success, message, data: { ...enrollment } }
          const enrollmentData = profileRes.data?.data || profileRes.data;
          appId =
            enrollmentData?.application?._id?.toString?.() ||
            (enrollmentData?.applicationId != null
              ? String(enrollmentData.applicationId)
              : undefined);
        }
      } catch {
        // ignore
      }
    }

    if (approval === "Approved" || approval === "Approved/Payment Due") {
      if (!appId) {
        toast.error("Could not find application. Try again.");
        return;
      }
      try {
        await reviewLaunchpadApplication(appId, "ACCEPTED");
        toast.success("Approved! 60-day countdown started.");
      } catch (err) {
        const msg = err?.response?.data?.message || "Could not approve. Try again.";
        toast.error(msg);
        return;
      }
    } else if (approval === "Rejected") {
      if (appId) {
        try {
          await reviewLaunchpadApplication(appId, "REJECTED");
          toast.success("Application rejected.");
        } catch {
          toast.error("Could not reject. Try again.");
          return;
        }
      }
    }

    setCurrentStatus(approval);

    if (onUpdateStudent) {
      onUpdateStudent({
        ...student,
        // Map "Approved" → "Approved/Payment Due" so the 60-day countdown shows in the table
        currentStatus:
          approval === "Approved" ? "Approved/Payment Due" : approval,
        approvedDate:
          approval === "Approved" || approval === "Approved/Payment Due"
            ? new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : student.approvedDate,
      });
    }

    setShowApproval(false);
    if (onRefresh) onRefresh();
  };

  const handleReject = () => {
    setCurrentStatus("Rejected");
    setApproval("Rejected");
    if (onUpdateStudent) {
      onUpdateStudent({
        ...student,
        currentStatus: "Rejected",
        approvedDate: "—",
      });
    }
  };

  const canReject =
    currentStatus === "Not Approved" ||
    currentStatus === "Approved/Payment Due" ||
    currentStatus === "Payment Due";

  const isApprovedPaymentDue =
    currentStatus === "Approved/Payment Due" || currentStatus === "Payment Due";

  const showPaymentHistory =
    isApprovedPaymentDue || currentStatus === "Payment Completed";

  const getStatusBadge = (st) => {
    switch (st) {
      case "Payment Completed":
        return "bg-emerald-50/80 text-emerald-600 border-emerald-100";
      case "Not Approved":
      case "Rejected":
        return "bg-red-50/80 text-red-600 border-red-100";
      case "Approved/Payment Due":
      case "Payment Due":
        return "bg-amber-50/80 text-amber-600 border-amber-100";
      case "Approved":
        return "bg-purple-50/80 text-purple-600 border-purple-100";
      case "Onboarded":
        return "bg-teal-50/80 text-teal-600 border-teal-100";
      default:
        return "bg-purple-50/80 text-purple-700 border-purple-100";
    }
  };

  return (
    <>
      {/* 1. Main Candidate Details Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 sm:p-6 overflow-y-auto font-['Inter',sans-serif]">
        <section className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl animate-in zoom-in-95 duration-200 border border-slate-100">
          {/* Header */}
          <header className="flex items-start justify-between border-b border-slate-100 px-6 py-5 sm:px-8 shrink-0">
            <div>
              <h1 className="text-xl font-medium tracking-tight text-slate-800 sm:text-2xl">
                {candidateName}
              </h1>
              <p className="mt-0.5 text-xs font-normal text-slate-400">
                Unique ID: {portalId}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close candidate details"
              className="rounded-lg bg-slate-50 p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
            >
              <X size={18} />
            </button>
          </header>

          {/* Modal Content */}
          <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
            {/* Candidate Information */}
            <div>
              <h2 className="mb-3.5 text-xs sm:text-sm font-medium text-slate-700">
                Candidate Information
              </h2>

              <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-[11px] font-normal text-slate-400">Email Address</p>
                  <p className="mt-0.5 text-xs font-normal text-slate-700 break-words">{email}</p>
                </div>
                <div>
                  <p className="text-[11px] font-normal text-slate-400">Phone Number</p>
                  <p className="mt-0.5 text-xs font-normal text-slate-700 break-words">{phone}</p>
                </div>
                <div>
                  <p className="text-[11px] font-normal text-slate-400">Desired Role</p>
                  <p className="mt-0.5 text-xs font-normal text-slate-700 break-words">{role}</p>
                </div>
                <div>
                  <p className="text-[11px] font-normal text-slate-400">Registration Date</p>
                  <p className="mt-0.5 text-xs font-normal text-slate-700 break-words">
                    {registrationDate}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-normal text-slate-400">Program</p>
                  <p className="mt-0.5 text-xs font-normal text-slate-700 break-words">
                    {program}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-normal text-slate-400">Program Fee</p>
                  <p className="mt-0.5 text-xs font-normal text-slate-700 break-words">
                    {money(fee)}
                  </p>
                </div>
              </div>
            </div>

            {/* Program & Payment Summary */}
            <div>
              <h2 className="mb-3 text-xs sm:text-sm font-medium text-slate-700">
                Program &amp; Payment Summary
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-[11px] font-normal text-slate-400">Program Fee</p>
                  <p className="mt-1 text-base sm:text-lg font-medium text-slate-800">
                    {money(fee)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-[11px] font-normal text-slate-400">Total Received</p>
                  <p className="mt-1 text-base sm:text-lg font-medium text-slate-800">
                    {money(received)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-[11px] font-normal text-slate-400">Balance Due</p>
                  <p className="mt-1 text-base sm:text-lg font-medium text-slate-800">
                    {money(balance)}
                  </p>
                </div>
              </div>

              {/* Status Pill & Actions */}
              <div className="mt-4">
                <p className="mb-1.5 text-[11px] font-normal text-slate-400">
                  Registration / Approval Status
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-normal border ${getStatusBadge(
                      currentStatus
                    )}`}
                  >
                    {currentStatus}
                  </span>
                  {canReject && (
                    <button
                      type="button"
                      onClick={handleReject}
                      className="rounded-md border border-red-200 bg-red-50/70 px-2.5 py-1 text-[11px] font-normal text-red-600 hover:bg-red-100/70 transition cursor-pointer"
                    >
                      Reject
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Payment History Section (Only shown for Approved/Payment Due & Payment Completed) */}
            {showPaymentHistory && (
              <section className="overflow-hidden rounded-xl border border-slate-200/80">
                <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-xs sm:text-sm font-medium text-slate-700">
                      Payment History
                    </h2>
                    <p className="mt-0.5 text-[11px] font-normal text-slate-400">
                      Online payments and manually recorded receipts
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenAddPayment}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 font-normal text-white transition hover:bg-blue-700 text-xs shadow-2xs cursor-pointer"
                  >
                    <Plus size={14} />
                    Update Payment
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-xs">
                    <thead className="bg-slate-50/80 text-[10px] uppercase tracking-wider text-slate-400 font-normal border-b border-slate-100">
                      <tr>
                        {["DATE", "METHOD", "REFERENCE / UTR", "RECORDED BY", "AMOUNT", "ACTIONS"].map(
                          (heading) => (
                            <th
                              key={heading}
                              className={`px-3.5 py-2.5 font-normal ${
                                heading === "ACTIONS" ? "text-right" : ""
                              }`}
                            >
                              {heading}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {payments.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-7 text-center text-xs font-normal text-slate-400"
                          >
                            No payment history recorded yet.
                          </td>
                        </tr>
                      ) : (
                        payments.map((payment) => (
                          <tr
                            key={payment.id}
                            className="hover:bg-slate-50/50 transition-colors"
                          >
                            <td className="whitespace-nowrap px-3.5 py-3 text-slate-600 font-normal">
                              {dateLabel(payment.date)}
                            </td>
                            <td className="px-3.5 py-3">
                              <p className="font-normal text-slate-700">
                                {payment.method}
                              </p>
                              <p className="mt-0.5 text-[10px] font-normal text-slate-400">
                                {payment.account}
                              </p>
                            </td>
                            <td className="px-3.5 py-3">
                              <p className="break-all font-mono text-slate-600 text-[11px]">
                                {payment.reference || "—"}
                              </p>
                              {isVerifiedPayment(payment.verification) ? (
                                <span className="inline-block mt-0.5 text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-normal">
                                  Verified
                                </span>
                              ) : String(payment.verification || "")
                                  .toLowerCase()
                                  .includes("pending") ? (
                                <span className="inline-block mt-0.5 text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-normal">
                                  Pending
                                </span>
                              ) : (
                                <span className="inline-block mt-0.5 text-[10px] text-red-600 bg-red-50 px-1.5 py-0.5 rounded font-normal">
                                  {payment.verification || "Unverified"}
                                </span>
                              )}
                            </td>
                            <td className="px-3.5 py-3">
                              <p className="font-normal text-slate-600">
                                {payment.recordedBy}
                              </p>
                              {payment.remarks && (
                                <p className="mt-0.5 text-[10px] font-normal text-slate-400">
                                  {payment.remarks}
                                </p>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-3.5 py-3 font-medium text-slate-700">
                              {money(payment.amount)}
                            </td>
                            <td className="whitespace-nowrap px-3.5 py-3 text-right">
                              <div className="inline-flex items-center gap-1 justify-end">
                                <button
                                  type="button"
                                  onClick={() => handleEditPayment(payment)}
                                  className="p-1 rounded text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                                  title="Edit payment"
                                >
                                  <Pencil size={13} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeletePayment(payment.id)}
                                  className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                                  title="Delete payment"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>

          {/* Modal Footer */}
          <footer className="flex flex-wrap justify-end gap-2.5 border-t border-slate-100 px-6 py-4 sm:px-8 shrink-0">
            {canReject && (
              <button
                type="button"
                onClick={handleReject}
                className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-2 font-normal text-xs text-red-600 hover:bg-red-100 transition cursor-pointer"
              >
                Reject
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 font-normal text-xs text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => setShowApproval(true)}
              className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2 font-normal text-xs text-blue-600 hover:bg-blue-100/70 transition cursor-pointer"
            >
              Update Approval Status
            </button>
          </footer>
        </section>
      </div>

      {/* 2. Update Candidate Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-3 sm:p-6 overflow-y-auto font-['Inter',sans-serif]">
          <section className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl animate-in zoom-in-95 duration-200 border border-slate-100">
            {/* Header */}
            <header className="flex items-start justify-between border-b border-slate-100 px-6 py-4 sm:px-8 shrink-0">
              <div>
                <h2 className="text-base sm:text-lg font-medium text-slate-800">
                  {editingPaymentId
                    ? "Edit Candidate Payment"
                    : "Update Candidate Payment"}
                </h2>
                <p className="mt-0.5 text-xs font-normal text-slate-400">
                  {editingPaymentId
                    ? "Modify payment details and verification status."
                    : "Record money received directly into the company account."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowPayment(false);
                  setEditingPaymentId(null);
                  setError("");
                }}
                aria-label="Close payment form"
                className="rounded-lg bg-slate-50 p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X size={18} />
              </button>
            </header>

            {/* Form */}
            <form
              onSubmit={handleSavePayment}
              className="overflow-y-auto px-6 py-5 sm:px-8 space-y-5"
            >
              {/* Candidate Box */}
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <p className="text-[10px] font-normal uppercase tracking-wider text-slate-400">
                  Candidate
                </p>
                <h3 className="mt-0.5 text-sm sm:text-base font-medium text-slate-800">
                  {candidateName}
                </h3>
                <p className="text-xs font-normal text-slate-400">{portalId}</p>
                <p className="mt-1 text-xs font-normal text-slate-600">
                  Current balance:{" "}
                  <span className="font-medium text-slate-700">
                    {money(balance)}
                  </span>
                </p>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">
                <label className={labelClass}>
                  Amount Received (₹) *
                  <input
                    type="number"
                    min="1"
                    max={balance}
                    step="0.01"
                    required
                    value={paymentForm.amount}
                    onChange={(e) => updatePaymentField("amount", e.target.value)}
                    placeholder="e.g. 25000"
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  Payment Date *
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={paymentForm.date}
                      onChange={(e) => updatePaymentField("date", e.target.value)}
                      className={inputClass}
                    />
                    <CalendarDays
                      className="pointer-events-none absolute right-4 top-4 hidden text-slate-400"
                      size={16}
                    />
                  </div>
                </label>

                <label className={labelClass}>
                  Payment Method *
                  <select
                    required
                    value={paymentForm.method}
                    onChange={(e) => updatePaymentField("method", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select method</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer / NEFT / RTGS">
                      Bank Transfer / NEFT / RTGS
                    </option>
                    <option value="IMPS">IMPS</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Cash">Cash</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Transaction ID / UTR
                  <input
                    value={paymentForm.reference}
                    onChange={(e) => updatePaymentField("reference", e.target.value)}
                    placeholder="Enter transaction reference"
                    className={inputClass}
                  />
                  <span className="mt-1 block text-[10px] font-normal text-slate-400">
                    Recommended for bank transfers and UPI.
                  </span>
                </label>

                <label className={labelClass}>
                  Payment Received In *
                  <select
                    required
                    value={paymentForm.account}
                    onChange={(e) => updatePaymentField("account", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select account</option>
                    <option value="Company Bank Account">Company Bank Account</option>
                    <option value="Company UPI">Company UPI</option>
                    <option value="Cash Counter">Cash Counter</option>
                    <option value="Other Company Account">
                      Other Company Account
                    </option>
                  </select>
                </label>

                <label className={labelClass}>
                  Verification Status *
                  <select
                    required
                    value={paymentForm.verification}
                    onChange={(e) =>
                      updatePaymentField("verification", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="Verified — Receipt confirmed">
                      Verified — Receipt confirmed
                    </option>
                    <option value="Pending">Pending verification</option>
                    <option value="Rejected">Rejected — Not confirmed</option>
                  </select>
                </label>

                <label className={`${labelClass} md:col-span-2`}>
                  Admin Remarks
                  <textarea
                    rows={2}
                    value={paymentForm.remarks}
                    onChange={(e) => updatePaymentField("remarks", e.target.value)}
                    placeholder="Optional notes, receipt details or instalment information"
                    className={inputClass}
                  />
                </label>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-2.5 text-xs font-normal text-red-600"
                >
                  {error}
                </p>
              )}

              <p className="text-[11px] font-normal leading-4 text-slate-400">
                Only record payments that you have actually received. Keep the bank
                receipt or transaction proof for reconciliation.
              </p>

              {/* Form Buttons */}
              <div className="flex flex-wrap justify-end gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowPayment(false);
                    setEditingPaymentId(null);
                    setError("");
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-normal text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-normal text-white hover:bg-blue-700 transition shadow-2xs cursor-pointer"
                >
                  {editingPaymentId
                    ? "Update Payment Record"
                    : "Save Payment Record"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* 3. Update Approval Status Modal */}
      {showApproval && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 font-['Inter',sans-serif]">
          <form
            onSubmit={handleSaveApproval}
            className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl animate-in zoom-in-95 duration-200 border border-slate-100"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-sm font-medium text-slate-800">
                Update Approval Status
              </h2>
              <button
                type="button"
                onClick={() => setShowApproval(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <label className={`${labelClass} mt-4 block`}>
              Approval Status
              <select
                value={approval}
                onChange={(e) => setApproval(e.target.value)}
                className={inputClass}
              >
                <option value="Approved">Approved</option>
                <option value="Not Approved">Not Approved</option>
                <option value="Approved/Payment Due">Approved/Payment Due</option>
                <option value="Payment Completed">Payment Completed</option>
                <option value="Onboarded">Onboarded</option>
                <option value="Rejected">Rejected</option>
              </select>
            </label>

            <div className="mt-5 flex justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowApproval(false)}
                className="rounded-xl border border-slate-200 px-3.5 py-1.5 text-xs font-normal text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-normal text-white hover:bg-blue-700 transition cursor-pointer"
              >
                Save Status
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
