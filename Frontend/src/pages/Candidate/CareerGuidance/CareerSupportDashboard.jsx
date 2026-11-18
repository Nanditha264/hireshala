import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plus, X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import {
  getCareerDashboardData,
  createSupportTicket,
  completeSupportTicket,
} from "../../../services/candidate/careerGuidanceApi";

export default function CareerSupportDashboard() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Dynamic Plan Details
  const storedPlan = JSON.parse(
    localStorage.getItem("careerSupportPlan") || "null"
  );
  const initialType =
    state?.selectedPlan?.name ||
    state?.selectedPlan?.supportDuration ||
    storedPlan?.name ||
    storedPlan?.supportDuration ||
    "3 Months";

  const rawPrice =
    state?.selectedPlan?.price ||
    storedPlan?.price ||
    storedPlan?.amountPaid ||
    "₹599";
  const initialAmount = String(rawPrice).startsWith("₹")
    ? String(rawPrice)
    : `₹${rawPrice}`;

  const [plan, setPlan] = useState({
    type: initialType,
    amount: initialAmount,
    enrollmentDate: storedPlan?.enrollmentDate || "01 Nov 2026",
    expiryDate: storedPlan?.expiryDate || "31 Jan 2027",
    totalSessions:
      storedPlan?.totalSessions ||
      (initialType.includes("1 Month")
        ? 2
        : initialType.includes("6 Month")
        ? 10
        : initialType.includes("1 Year")
        ? 20
        : 5),
  });

  // Active Ticket state
  const [activeTicket, setActiveTicket] = useState(null);

  // Completed Session History
  const [sessionHistory, setSessionHistory] = useState([
    {
      id: "sh-1",
      date: "14 Nov 2026",
      time: "11:00 AM",
      topic: "Resume review and ATS improvements",
      status: "Completed",
    },
    {
      id: "sh-2",
      date: "09 Nov 2026",
      time: "3:00 PM",
      topic: "Career direction and role selection",
      status: "Completed",
    },
    {
      id: "sh-3",
      date: "04 Nov 2026",
      time: "12:30 PM",
      topic: "Interview preparation fundamentals",
      status: "Completed",
    },
  ]);

  // Session History Pagination state
  const [historyPage, setHistoryPage] = useState(1);
  const [historyRowsPerPage, setHistoryRowsPerPage] = useState(5);

  useEffect(() => {
    setHistoryPage(1);
  }, [sessionHistory]);

  const totalHistoryItems = sessionHistory.length;
  const totalHistoryPages = Math.ceil(totalHistoryItems / historyRowsPerPage) || 0;
  const safeHistoryPage =
    totalHistoryPages > 0 ? Math.min(historyPage, totalHistoryPages) : 1;

  const paginatedSessionHistory = useMemo(() => {
    const startIndex = (safeHistoryPage - 1) * historyRowsPerPage;
    return sessionHistory.slice(startIndex, startIndex + historyRowsPerPage);
  }, [sessionHistory, safeHistoryPage, historyRowsPerPage]);

  // Modal State for Raising a New Ticket
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const defaultName =
    user.fullName ||
    (user.firstName
      ? `${user.firstName} ${user.lastName || ""}`.trim()
      : "") ||
    "Aarav Kumar";
  const defaultEmail = user.email || "aarav.kumar@example.com";
  const defaultMobile = user.mobile || user.phoneNumber || "9876543210";

  const [showModal, setShowModal] = useState(false);
  const [ticketForm, setTicketForm] = useState({
    name: defaultName,
    mobile: defaultMobile,
    email: defaultEmail,
    availability: "2 PM–4 PM",
    subject: "",
    summary: "",
  });

  // ================= FETCH DYNAMIC DASHBOARD DATA =================
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await getCareerDashboardData();
      const data = res?.data?.data || res?.data;

      if (data && data.plan) {
        setPlan({
          type: data.plan.type || initialType,
          amount: data.plan.amount
            ? String(data.plan.amount).startsWith("₹")
              ? data.plan.amount
              : `₹${data.plan.amount}`
            : initialAmount,
          enrollmentDate: data.plan.enrollmentDate || "01 Nov 2026",
          expiryDate: data.plan.expiryDate || "31 Jan 2027",
          totalSessions: data.plan.totalSessions || 5,
        });

        if (data.activeTicket) {
          setActiveTicket(data.activeTicket);
        } else if (!data.sessionHistory || data.sessionHistory.length === 0) {
          // Default initial active ticket if fresh plan
          setActiveTicket({
            ticketId: "HS-2026-1048",
            status: "In Progress",
            topic: "Guidance on interview preparation",
            raisedDate: "16 Nov 2026",
            availability: "2 PM–4 PM",
            summary:
              "I would like help preparing for upcoming interviews and improving my answers.",
          });
        } else {
          setActiveTicket(null);
        }

        if (Array.isArray(data.sessionHistory) && data.sessionHistory.length > 0) {
          setSessionHistory(data.sessionHistory);
        }
      } else {
        // Fallback default state matching target design
        setActiveTicket({
          ticketId: "HS-2026-1048",
          status: "In Progress",
          topic: "Guidance on interview preparation",
          raisedDate: "16 Nov 2026",
          availability: "2 PM–4 PM",
          summary:
            "I would like help preparing for upcoming interviews and improving my answers.",
        });
      }
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Dynamic calculations
  const sessionsUsed = sessionHistory.length;
  const remainingSessions = Math.max(0, plan.totalSessions - sessionsUsed);
  const usedPercentage = Math.min(
    100,
    Math.round((sessionsUsed / (plan.totalSessions || 1)) * 100)
  );

  // ================= MARK TICKET AS COMPLETED =================
  const handleMarkCompleted = async () => {
    if (!activeTicket) return;

    try {
      // Optimistic update
      const completedEntry = {
        id: `sh-${Date.now()}`,
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        time: new Date().toLocaleTimeString("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }),
        topic: activeTicket.topic,
        status: "Completed",
      };

      setSessionHistory((prev) => [completedEntry, ...prev]);
      const currentTicketId = activeTicket.ticketId;
      setActiveTicket(null);
      toast.success("Session completed and recorded in history!");

      // Sync with backend
      await completeSupportTicket(currentTicketId);
    } catch (err) {
      console.warn("Backend ticket sync info:", err);
    }
  };

  // ================= SUBMIT NEW TICKET =================
  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (activeTicket) {
      toast.error("You already have an active ticket open.");
      return;
    }

    if (!ticketForm.subject.trim()) {
      toast.error("Please enter a subject.");
      return;
    }

    try {
      setSubmitting(true);
      const generatedId = `HS-${new Date().getFullYear()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

      const newTicketData = {
        ticketId: generatedId,
        status: "In Progress",
        topic: ticketForm.subject,
        raisedDate: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        availability: ticketForm.availability || "2 PM–4 PM",
        summary:
          ticketForm.summary.trim() ||
          "I would like help preparing for upcoming interviews and improving my answers.",
      };

      // Optimistic UI update
      setActiveTicket(newTicketData);
      setTicketForm((prev) => ({ ...prev, subject: "", summary: "" }));
      setShowModal(false);
      toast.success("Support ticket raised successfully!");

      // Call API
      await createSupportTicket(newTicketData);
    } catch (err) {
      console.warn("Backend ticket creation info:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#F8FAFD] px-4 py-6 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Subtitle */}
        <p className="text-xs sm:text-sm text-slate-500 font-normal -mt-2">
          Keep track of your plan, sessions and support requests.
        </p>

        {/* ========================================================
            ROW 1: PLAN DETAILS & SESSION USAGE
        ======================================================== */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* CARD 1: PLAN DETAILS */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Plan Details
              </h2>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#005DF6]">
                {plan.type}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-y-5 gap-x-4">
              <div>
                <span className="text-xs font-medium text-slate-400">
                  Plan Type
                </span>
                <p className="mt-1 text-sm font-bold text-slate-800">
                  {plan.type}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-slate-400">
                  Amount Paid
                </span>
                <p className="mt-1 text-xl font-bold text-slate-900 tracking-tight">
                  {plan.amount}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-slate-400">
                  Enrollment Date
                </span>
                <p className="mt-1 text-sm font-bold text-slate-800">
                  {plan.enrollmentDate}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-slate-400">
                  Expiry Date
                </span>
                <p className="mt-1 text-sm font-bold text-slate-800">
                  {plan.expiryDate}
                </p>
              </div>
            </div>
          </div>

          {/* CARD 2: SESSION USAGE */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Session Usage
              </h2>
              <span className="text-xs font-medium text-slate-400">
                Your plan allocation
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-slate-900">
                  {sessionsUsed}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  / {plan.totalSessions} sessions used
                </span>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {usedPercentage}% used
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#2867ED] transition-all duration-500"
                style={{ width: `${usedPercentage}%` }}
              />
            </div>

            {/* 3 Columns Stat */}
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
              <div>
                <span className="text-xs font-medium text-slate-400">
                  Total sessions
                </span>
                <p className="mt-1 text-base font-bold text-slate-900">
                  {plan.totalSessions}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-slate-400">
                  Sessions used
                </span>
                <p className="mt-1 text-base font-bold text-slate-900">
                  {sessionsUsed}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-slate-400">
                  Remaining
                </span>
                <p className="mt-1 text-base font-bold text-slate-900">
                  {remainingSessions}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            ROW 2: RAISE A TICKET SECTION
        ======================================================== */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Raise a Ticket
            </h2>
            <span className="text-xs font-medium text-slate-400">
              Career support assistance
            </span>
          </div>

          {/* Sub-header banner */}
          <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-slate-200/80 bg-[#FAFCFF] p-4 sm:flex-row sm:items-center sm:p-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Need help or want to discuss something?
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Send a support request and our team will get back to you during
                your selected availability.
              </p>
            </div>

            {activeTicket ? (
              <button
                type="button"
                disabled
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-400 shadow-2xs cursor-not-allowed"
              >
                Ticket Already Open
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#012C95] px-5 py-2.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-[#001F6B] active:scale-95"
              >
                <Plus size={16} />
                <span>Raise a Ticket</span>
              </button>
            )}
          </div>

          {/* ACTIVE TICKET (YELLOW / AMBER CARD) */}
          {activeTicket ? (
            <div className="mt-4 rounded-2xl border border-[#FDE68A] bg-[#FFFDF5] p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Ticket ID: {activeTicket.ticketId}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  {activeTicket.status}
                </span>
              </div>

              <h3 className="mt-2 text-base font-bold text-slate-900">
                {activeTicket.topic}
              </h3>

              <div className="mt-1 flex flex-wrap gap-4 text-xs text-slate-500">
                <span>Raised: {activeTicket.raisedDate}</span>
                <span>Availability: {activeTicket.availability}</span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                <strong className="font-semibold text-slate-700">
                  Summary:{" "}
                </strong>
                {activeTicket.summary}
              </p>

              <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-[#FEEBA4] pt-4 sm:flex-row sm:items-center">
                <span className="text-xs text-slate-500">
                  You can raise another ticket once this ticket is marked
                  Completed.
                </span>

                <button
                  type="button"
                  onClick={handleMarkCompleted}
                  className="cursor-pointer rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-amber-900 shadow-2xs transition-all hover:bg-amber-50 active:scale-95"
                >
                  Mark as Completed 
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex items-center justify-center rounded-xl border border-dashed border-slate-200 py-8 text-center">
              <p className="text-xs text-slate-400">
                No active tickets. Click "Raise a Ticket" to book your next
                mentorship session.
              </p>
            </div>
          )}
        </div>

        {/* ========================================================
            ROW 3: SESSION HISTORY
        ======================================================== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Session History
            </h2>
            <span className="text-xs font-medium text-slate-400">
              Completed sessions only
            </span>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {paginatedSessionHistory.length > 0 ? (
              paginatedSessionHistory.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  {/* Left: Date & Time */}
                  <div className="flex items-center gap-6 sm:w-48 shrink-0">
                    <div>
                      <span className="text-[11px] font-medium text-slate-400">
                        Session date
                      </span>
                      <p className="text-xs font-bold text-slate-800">
                        {item.date}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-slate-400">
                        Session time
                      </span>
                      <p className="text-xs font-bold text-slate-800">
                        {item.time}
                      </p>
                    </div>
                  </div>

                  {/* Middle: Topic */}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.topic}
                    </p>
                  </div>

                  {/* Right: Badge */}
                  <div className="shrink-0">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-200/80">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-xs text-slate-400">
                No completed sessions yet.
              </p>
            )}
          </div>

          {totalHistoryItems > 0 && (
            <div className="mt-4 -mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
              <CommonPagination
                currentPage={safeHistoryPage}
                totalPages={totalHistoryPages}
                totalItems={totalHistoryItems}
                rowsPerPage={historyRowsPerPage}
                onPageChange={setHistoryPage}
                onRowsPerPageChange={(newSize) => {
                  setHistoryRowsPerPage(newSize);
                  setHistoryPage(1);
                }}
                pageSizeOptions={[3, 5, 10, 20]}
              />
            </div>
          )}
        </div>
      </div>

      {/* ========================================================
          MODAL: RAISE A SUPPORT TICKET
      ======================================================== */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#0F172A]">
                  Raise a Support Ticket
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
                  Share a few details so our team can assist you.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="cursor-pointer rounded-lg bg-slate-100 p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateTicket} className="mt-6 space-y-4">
              {/* Row 1: Name + Mobile Number */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketForm.name}
                    onChange={(e) =>
                      setTicketForm({ ...ticketForm, name: e.target.value })
                    }
                    placeholder="Aarav Kumar"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={ticketForm.mobile}
                    onChange={(e) =>
                      setTicketForm({ ...ticketForm, mobile: e.target.value })
                    }
                    placeholder="9876543210"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Row 2: Email ID + Availability */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    Email ID
                  </label>
                  <input
                    type="email"
                    required
                    value={ticketForm.email}
                    onChange={(e) =>
                      setTicketForm({ ...ticketForm, email: e.target.value })
                    }
                    placeholder="aarav.kumar@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800">
                    Availability
                  </label>
                  <select
                    value={ticketForm.availability}
                    onChange={(e) =>
                      setTicketForm({
                        ...ticketForm,
                        availability: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-hidden"
                  >
                    <option value="">Select a time slot</option>
                    <option value="10 AM–12 PM">10 AM–12 PM</option>
                    <option value="2 PM–4 PM">2 PM–4 PM</option>
                    <option value="4 PM–6 PM">4 PM–6 PM</option>
                    <option value="6 PM–8 PM">6 PM–8 PM</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Subject */}
              <div>
                <label className="block text-xs font-semibold text-slate-800">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={ticketForm.subject}
                  onChange={(e) =>
                    setTicketForm({ ...ticketForm, subject: e.target.value })
                  }
                  placeholder="What do you need help with?"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden"
                />
              </div>

              {/* Row 4: Summary */}
              <div>
                <label className="block text-xs font-semibold text-slate-800">
                  Summary
                </label>
                <textarea
                  rows={4}
                  value={ticketForm.summary}
                  onChange={(e) =>
                    setTicketForm({ ...ticketForm, summary: e.target.value })
                  }
                  placeholder="Briefly describe your request..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 p-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0B254E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#081C3D] transition-colors disabled:opacity-50"
                >
                  {submitting && <Loader2 size={16} className="animate-spin" />}
                  <span>Submit Ticket</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
