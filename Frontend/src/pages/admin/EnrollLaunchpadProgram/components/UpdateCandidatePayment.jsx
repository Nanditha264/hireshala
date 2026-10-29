
import { useState } from "react";
import { X, CalendarDays } from "lucide-react";

const UpdateCandidatePayment = ({
    candidate = {
        name: "Aarav Sharma",
        portalId: "HLCP00123",
        balance: 119000,
    },
    onClose = () => { },
    onSave = () => { },
}) => {
    const [form, setForm] = useState({
        amount: "",
        date: new Date().toLocaleDateString("en-CA"),
        method: "",
        reference: "",
        account: "",
        verification: "Verified",
        remarks: "",
    });

    const [error, setError] = useState("");

    const update = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const inputClass =
        "mt-2 w-full rounded-xl border border-[#D8E1EF] bg-white px-4 py-4 text-base text-[#17243D] outline-none transition placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-50";

    const labelClass = "block text-base font-semibold text-[#17243D]";

    const handleSubmit = (e) => {
        e.preventDefault();

        const amount = Number(form.amount);

        if (!Number.isFinite(amount) || amount <= 0) {
            setError("Please enter a valid payment amount.");
            return;
        }

        if (amount > candidate.balance) {
            setError("Amount cannot exceed the current balance.");
            return;
        }

        if (!form.method || !form.account || !form.date) {
            setError("Please complete all required fields.");
            return;
        }

        onSave({
            ...form,
            amount,
            candidateId: candidate.portalId,
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/65 p-3 sm:p-6">
            <section className="flex max-h-[96vh] w-full max-w-[1110px] flex-col overflow-hidden rounded-[22px] bg-white shadow-2xl">
                {/* Header */}
                <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[#DCE3EE] px-6 py-6 sm:px-11 sm:py-8">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-[#17243D] sm:text-4xl">
                            Update Candidate Payment
                        </h2>
                        <p className="mt-2 text-sm text-[#64748B] sm:text-xl">
                            Record money received directly into the company account.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close payment modal"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F3F8] text-2xl font-semibold text-black transition hover:bg-[#E2E8F0]"
                    >
                        <X size={23} />
                    </button>
                </header>

                {/* Scrollable Form */}
                <form
                    onSubmit={handleSubmit}
                    className="overflow-y-auto px-6 py-6 sm:px-11 sm:py-8"
                >
                    {/* Candidate Card */}
                    <div className="rounded-2xl border border-[#DCE4F0] bg-[#F6F8FC] px-5 py-5 sm:px-7">
                        <p className="text-sm text-[#64748B] sm:text-lg">Candidate</p>

                        <h3 className="mt-1 text-2xl font-bold text-[#17243D] sm:text-3xl">
                            {candidate.name}
                        </h3>

                        <p className="mt-1 text-sm text-[#64748B] sm:text-lg">
                            {candidate.portalId}
                        </p>

                        <p className="mt-1 text-sm text-[#64748B] sm:text-lg">
                            Current balance:{" "}
                            <span className="font-medium">
                                {new Intl.NumberFormat("en-IN", {
                                    style: "currency",
                                    currency: "INR",
                                    maximumFractionDigits: 0,
                                }).format(candidate.balance)}
                            </span>
                        </p>
                    </div>

                    {/* Form Fields */}
                    <div className="mt-7 grid grid-cols-1 gap-x-7 gap-y-6 md:grid-cols-2">
                        <label className={labelClass}>
                            Amount Received (₹) *
                            <input
                                type="number"
                                name="amount"
                                min="1"
                                max={candidate.balance}
                                step="0.01"
                                required
                                value={form.amount}
                                onChange={update}
                                placeholder="e.g. 25000"
                                className={inputClass}
                            />
                        </label>

                        <label className={labelClass}>
                            Payment Date *
                            <div className="relative">
                                <input
                                    type="date"
                                    name="date"
                                    max={new Date().toLocaleDateString("en-CA")}
                                    required
                                    value={form.date}
                                    onChange={update}
                                    className={inputClass}
                                />
                                <CalendarDays
                                    size={18}
                                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                                />
                            </div>
                        </label>

                        <label className={labelClass}>
                            Payment Method *
                            <select
                                name="method"
                                required
                                value={form.method}
                                onChange={update}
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
                                type="text"
                                name="reference"
                                value={form.reference}
                                onChange={update}
                                placeholder="Enter transaction reference"
                                className={inputClass}
                            />
                            <span className="mt-2 block text-sm font-normal text-[#64748B] sm:text-base">
                                Recommended for bank transfers and UPI.
                            </span>
                        </label>

                        <label className={labelClass}>
                            Payment Received In *
                            <select
                                name="account"
                                required
                                value={form.account}
                                onChange={update}
                                className={inputClass}
                            >
                                <option value="">Select account</option>
                                <option value="Company Bank Account">
                                    Company Bank Account
                                </option>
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
                                name="verification"
                                required
                                value={form.verification}
                                onChange={update}
                                className={inputClass}
                            >
                                <option value="Verified">
                                    Verified — Receipt confirmed
                                </option>
                                <option value="Pending">Pending verification</option>
                                <option value="Rejected">Rejected — Not confirmed</option>
                            </select>
                        </label>

                        <label className={`${labelClass} md:col-span-2`}>
                            Admin Remarks
                            <textarea
                                name="remarks"
                                rows={3}
                                value={form.remarks}
                                onChange={update}
                                placeholder="Optional notes, receipt details or instalment information"
                                className={`${inputClass} resize-y`}
                            />
                        </label>
                    </div>

                    {/* Helper Text */}
                    <p className="mt-5 text-sm leading-6 text-[#64748B] sm:text-base">
                        Only record payments that you have actually received. Keep the
                        bank receipt or transaction proof for reconciliation.
                    </p>

                    {error && (
                        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </p>
                    )}

                    {/* Footer */}
                    <footer className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-[#D8E1EF] px-6 py-3.5 font-semibold text-black transition hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-[#2856DE] px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-[#1745C5] focus:ring-4 focus:ring-blue-100"
                        >
                            Save Payment Record
                        </button>
                    </footer>
                </form>
            </section>
        </div>
    );
};

export default UpdateCandidatePayment;
