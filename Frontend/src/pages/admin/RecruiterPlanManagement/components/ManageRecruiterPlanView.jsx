import { memo, useState } from "react";

const getTodayIso = () => new Date().toISOString().slice(0, 10);

const getDefaultToIso = () => {
  const d = new Date();
  d.setMonth(d.getMonth() + 6);
  return d.toISOString().slice(0, 10);
};

const ManageRecruiterPlanView = ({
  recruiter,
  defaults,
  saving,
  onBack,
  onSave,
}) => {
  const defaultFree = defaults?.freeLimitPerMonth ?? 5;
  const defaultApp = defaults?.applicationLimitPerJob ?? 50;

  const [planType, setPlanType] = useState(recruiter.planType || "Default");
  const [customFreeLimit, setCustomFreeLimit] = useState(
    String(recruiter.customFreeLimit || 10)
  );
  const [customValidFrom, setCustomValidFrom] = useState(
    recruiter.customValidFrom || getTodayIso()
  );
  const [customValidTo, setCustomValidTo] = useState(
    recruiter.customValidTo || getDefaultToIso()
  );
  const [customAppLimitType, setCustomAppLimitType] = useState(
    recruiter.customAppLimitType || "Number"
  );
  const [customAppLimitNumber, setCustomAppLimitNumber] = useState(
    String(recruiter.customAppLimitNumber || 100)
  );
  const [customStatus, setCustomStatus] = useState(
    recruiter.customStatus || "Active"
  );
  const [formError, setFormError] = useState("");

  const used = Number(recruiter.freeJobsUsedThisMonth || 0);
  const limit = Number(recruiter.monthlyLimit || 0);
  const pct =
    !recruiter.isQuotaDisabled && limit > 0
      ? Math.min(100, Math.round((used / limit) * 100))
      : 0;

  let badgeClass =
    "px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-extrabold";
  let badgeText = "Default Plan";
  if (recruiter.planType === "Custom") {
    badgeClass =
      "px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0B2E7A] text-[11px] font-extrabold";
    badgeText = `Custom Plan (${recruiter.customStatusText || recruiter.customStatus})`;
  } else if (recruiter.planType === "Disabled") {
    badgeClass =
      "px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-extrabold";
    badgeText = "Free Jobs Disabled";
  }

  const handlePlanModeChange = (mode) => {
    setPlanType(mode);
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (planType === "Custom") {
      const freeNum = Number.parseInt(customFreeLimit, 10);
      const appNum = Number.parseInt(customAppLimitNumber, 10);

      if (!freeNum || freeNum < 1) {
        setFormError(
          "Please enter a valid custom monthly free job limit (minimum 1)."
        );
        return;
      }
      if (!customValidFrom || !customValidTo) {
        setFormError(
          "Please select both Custom Validity From and To dates."
        );
        return;
      }
      if (customValidTo < customValidFrom) {
        setFormError(
          "Custom Validity To date must be on or after the From date."
        );
        return;
      }
      if (customAppLimitType === "Number" && (!appNum || appNum < 1)) {
        setFormError(
          "Please enter a valid numeric application limit per job or select Unlimited."
        );
        return;
      }

      await onSave(recruiter._id, {
        planType: "Custom",
        customFreeLimit: freeNum,
        customValidFrom,
        customValidTo,
        customAppLimitType,
        ...(customAppLimitType === "Number"
          ? { customAppLimitNumber: appNum }
          : {}),
        customStatus,
      });
      return;
    }

    await onSave(recruiter._id, { planType });
  };

  return (
    <div className="max-w-5xl w-full mx-auto space-y-4">
      {/* Compact Top Action Bar */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold transition cursor-pointer"
          >
            Back to List
          </button>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
              {recruiter.recruiterName} ({recruiter.uniqueId})
            </h2>
            <p className="text-[11px] text-slate-500">
              {recruiter.companyName} · Configure individual job limits and plan
              status
            </p>
          </div>
        </div>

        <span className={badgeClass}>{badgeText}</span>
      </div>

      {/* Compact 2-Column Recruiter Information & Company Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recruiter Information */}
        <section className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
          <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
              Recruiter Information
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
              Active Account
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Unique ID
              </p>
              <p className="text-xs font-extrabold text-[#0B2E7A] mt-0.5">
                {recruiter.uniqueId}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Recruiter Name
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {recruiter.recruiterName}
              </p>
              <p className="text-[10px] text-slate-500">
                {recruiter.designation}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Mobile No
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {recruiter.mobile}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5 col-span-2">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Email ID
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5 break-all">
                {recruiter.email}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Joined On
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {recruiter.joinedOn}
              </p>
            </div>
          </div>
        </section>

        {/* Company Details */}
        <section className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
          <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
              Company Details
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B2E7A] text-[10px] font-bold">
              Verified Employer
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5 col-span-2">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Company Name
              </p>
              <p className="text-xs font-extrabold text-slate-900 mt-0.5">
                {recruiter.companyName}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Company Size
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {recruiter.companySize}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Industry
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {recruiter.industry}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                Location
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {recruiter.location}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
              <p className="text-[10.5px] font-semibold text-slate-500">
                GST / Reg. No
              </p>
              <p className="text-[11px] font-bold text-slate-800 mt-0.5">
                {recruiter.gstNumber}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Compact Current Usage Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
        <div className="border-b border-slate-100 pb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
            Usage &amp; Posting Summary
          </h3>
          <span className="text-[11px] font-semibold text-slate-500">
            Monthly free quota resets on the 1st of every month
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-slate-50 border border-slate-200/90 rounded-lg p-3 space-y-1.5">
            <p className="text-[10.5px] font-semibold text-slate-500">
              Monthly Free Jobs Quota
            </p>
            <p
              className={`text-sm font-extrabold ${
                recruiter.isQuotaDisabled ? "text-rose-600" : "text-[#0B2E7A]"
              }`}
            >
              {recruiter.isQuotaDisabled
                ? `0 / Disabled (${used} used)`
                : `${used} / ${limit} used`}
            </p>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  recruiter.isQuotaDisabled ? "bg-rose-400" : "bg-[#0B2E7A]"
                }`}
                style={{ width: `${recruiter.isQuotaDisabled ? 100 : pct}%` }}
              />
            </div>
            <p className="text-[10.5px] text-slate-500">
              App Limit: {recruiter.applicationLimitText}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/90 rounded-lg p-3 space-y-0.5">
            <p className="text-[10.5px] font-semibold text-slate-500">
              Total Free Jobs Posted
            </p>
            <p className="text-lg font-extrabold text-slate-900">
              {recruiter.totalFreeJobsPosted}
            </p>
            <p className="text-[10px] text-slate-500">Overall lifetime total</p>
          </div>

          <div className="bg-slate-50 border border-slate-200/90 rounded-lg p-3 space-y-0.5">
            <p className="text-[10.5px] font-semibold text-slate-500">
              Paid Jobs (This Month)
            </p>
            <p className="text-lg font-extrabold text-emerald-700">
              {recruiter.paidJobsThisMonth}
            </p>
            <p className="text-[10px] text-slate-500">
              Current month paid posts
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/90 rounded-lg p-3 space-y-0.5">
            <p className="text-[10.5px] font-semibold text-slate-500">
              Paid Jobs (Total)
            </p>
            <p className="text-lg font-extrabold text-slate-900">
              {recruiter.paidJobsTotal}
            </p>
            <p className="text-[10px] text-slate-500">All-time paid postings</p>
          </div>
        </div>
      </section>

      {/* Compact Per-Recruiter Job Limit & Plan Configuration */}
      <form
        noValidate
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4"
      >
        <div className="border-b border-slate-100 pb-2.5">
          <h3 className="text-sm font-extrabold text-slate-900">
            Job Limit &amp; Plan Configuration
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Set this recruiter to Default ({defaultFree} jobs/mo, {defaultApp}{" "}
            applications/job), Disable Free Jobs for this recruiter, or
            configure a Custom Plan.
          </p>
        </div>

        {/* 3 Plan Mode Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label htmlFor="planModeDefault" className="cursor-pointer block">
            <input
              id="planModeDefault"
              type="radio"
              name="planModeOption"
              value="Default"
              aria-label="Default Plan"
              checked={planType === "Default"}
              onChange={() => handlePlanModeChange("Default")}
              className="peer sr-only"
            />
            <div className="h-full p-3 rounded-xl border-2 border-slate-200 bg-slate-50/60 peer-checked:border-[#0B2E7A] peer-checked:bg-blue-50/50 transition space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900">
                  Default Plan
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700 text-[10px] font-bold">
                  Default
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                {defaultFree} free jobs/month &amp; {defaultApp}{" "}
                applications/job. Custom validity &amp; status set to NA.
              </p>
            </div>
          </label>

          <label htmlFor="planModeDisabled" className="cursor-pointer block">
            <input
              id="planModeDisabled"
              type="radio"
              name="planModeOption"
              value="Disabled"
              aria-label="Disable Free Jobs"
              checked={planType === "Disabled"}
              onChange={() => handlePlanModeChange("Disabled")}
              className="peer sr-only"
            />
            <div className="h-full p-3 rounded-xl border-2 border-slate-200 bg-slate-50/60 peer-checked:border-rose-600 peer-checked:bg-rose-50/50 transition space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900">
                  Disable Free Jobs
                </span>
                <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                  Disabled
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Disables free job posting for this individual recruiter (0 free
                jobs/month).
              </p>
            </div>
          </label>

          <label htmlFor="planModeCustom" className="cursor-pointer block">
            <input
              id="planModeCustom"
              type="radio"
              name="planModeOption"
              value="Custom"
              aria-label="Custom Plan"
              checked={planType === "Custom"}
              onChange={() => handlePlanModeChange("Custom")}
              className="peer sr-only"
            />
            <div className="h-full p-3 rounded-xl border-2 border-slate-200 bg-slate-50/60 peer-checked:border-[#0B2E7A] peer-checked:bg-blue-50/50 transition space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900">
                  Custom Plan
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#0B2E7A] text-[10px] font-bold">
                  Custom
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Assign custom monthly job limit, numeric or Unlimited
                application cap, validity dates &amp; status.
              </p>
            </div>
          </label>
        </div>

        {/* Custom Plan Settings Panel */}
        {planType === "Custom" && (
          <div className="bg-[#F8FAFC] border border-slate-200 border-l-[3px] border-l-[#0B2E7A] rounded-r-xl rounded-l-sm p-4 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="inputCustomFreeLimit"
                  className="block text-[11px] font-semibold text-slate-700 mb-1"
                >
                  Free Job Limit (Monthly){" "}
                  <span className="text-rose-600">*</span>
                </label>
                <input
                  type="number"
                  id="inputCustomFreeLimit"
                  min={1}
                  max={10000}
                  value={customFreeLimit}
                  onChange={(e) => setCustomFreeLimit(e.target.value)}
                  placeholder="e.g., 15"
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2E7A] focus:ring-2 focus:ring-[#0B2E7A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="inputValidFrom"
                  className="block text-[11px] font-semibold text-slate-700 mb-1"
                >
                  Custom Validity — From{" "}
                  <span className="text-rose-600">*</span>
                </label>
                <input
                  type="date"
                  id="inputValidFrom"
                  value={customValidFrom}
                  onChange={(e) => setCustomValidFrom(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2E7A] focus:ring-2 focus:ring-[#0B2E7A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="inputValidTo"
                  className="block text-[11px] font-semibold text-slate-700 mb-1"
                >
                  Custom Validity — To <span className="text-rose-600">*</span>
                </label>
                <input
                  type="date"
                  id="inputValidTo"
                  value={customValidTo}
                  onChange={(e) => setCustomValidTo(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2E7A] focus:ring-2 focus:ring-[#0B2E7A]/15"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Application Limit: Specific Number or Unlimited */}
              <div className="space-y-2">
                <p className="block text-[11px] font-semibold text-slate-700">
                  Application Limit per Job{" "}
                  <span className="text-rose-600">*</span>
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <label htmlFor="appLimitNumber" className="cursor-pointer">
                    <input
                      id="appLimitNumber"
                      type="radio"
                      name="customAppLimitOption"
                      value="Number"
                      aria-label="Specific Number"
                      checked={customAppLimitType === "Number"}
                      onChange={() => setCustomAppLimitType("Number")}
                      className="peer sr-only"
                    />
                    <div className="py-1.5 px-2.5 text-center text-[11px] font-bold rounded-lg border border-slate-300 bg-white text-slate-700 peer-checked:bg-[#0B2E7A] peer-checked:text-white peer-checked:border-[#0B2E7A] transition">
                      Specific Number
                    </div>
                  </label>

                  <label htmlFor="appLimitUnlimited" className="cursor-pointer">
                    <input
                      id="appLimitUnlimited"
                      type="radio"
                      name="customAppLimitOption"
                      value="Unlimited"
                      aria-label="Unlimited"
                      checked={customAppLimitType === "Unlimited"}
                      onChange={() => setCustomAppLimitType("Unlimited")}
                      className="peer sr-only"
                    />
                    <div className="py-1.5 px-2.5 text-center text-[11px] font-bold rounded-lg border border-slate-300 bg-white text-slate-700 peer-checked:bg-[#0B2E7A] peer-checked:text-white peer-checked:border-[#0B2E7A] transition">
                      Unlimited
                    </div>
                  </label>
                </div>

                {customAppLimitType === "Number" && (
                  <div>
                    <input
                      type="number"
                      id="inputCustomAppNumber"
                      aria-label="Max applications per job"
                      min={1}
                      max={100000}
                      value={customAppLimitNumber}
                      onChange={(e) => setCustomAppLimitNumber(e.target.value)}
                      placeholder="Max applications per job (e.g., 200)"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2E7A] focus:ring-2 focus:ring-[#0B2E7A]/15"
                    />
                  </div>
                )}
              </div>

              {/* Custom Status: Active / Expired / Inactive */}
              <div className="space-y-2">
                <p className="block text-[11px] font-semibold text-slate-700">
                  Custom Status <span className="text-rose-600">*</span>
                </p>

                <div className="grid grid-cols-3 gap-2">
                  <label htmlFor="customStatusActive" className="cursor-pointer">
                    <input
                      id="customStatusActive"
                      type="radio"
                      name="customStatusOption"
                      value="Active"
                      aria-label="Active"
                      checked={customStatus === "Active"}
                      onChange={() => setCustomStatus("Active")}
                      className="peer sr-only"
                    />
                    <div className="py-1.5 px-2 text-center text-[11px] font-bold rounded-lg border border-slate-300 bg-white text-slate-700 peer-checked:bg-emerald-600 peer-checked:text-white peer-checked:border-emerald-600 transition">
                      Active
                    </div>
                  </label>

                  <label htmlFor="customStatusExpired" className="cursor-pointer">
                    <input
                      id="customStatusExpired"
                      type="radio"
                      name="customStatusOption"
                      value="Expired"
                      aria-label="Expired"
                      checked={customStatus === "Expired"}
                      onChange={() => setCustomStatus("Expired")}
                      className="peer sr-only"
                    />
                    <div className="py-1.5 px-2 text-center text-[11px] font-bold rounded-lg border border-slate-300 bg-white text-slate-700 peer-checked:bg-amber-600 peer-checked:text-white peer-checked:border-amber-600 transition">
                      Expired
                    </div>
                  </label>

                  <label htmlFor="customStatusInactive" className="cursor-pointer">
                    <input
                      id="customStatusInactive"
                      type="radio"
                      name="customStatusOption"
                      value="Inactive"
                      aria-label="Inactive"
                      checked={customStatus === "Inactive"}
                      onChange={() => setCustomStatus("Inactive")}
                      className="peer sr-only"
                    />
                    <div className="py-1.5 px-2 text-center text-[11px] font-bold rounded-lg border border-slate-300 bg-white text-slate-700 peer-checked:bg-rose-600 peer-checked:text-white peer-checked:border-rose-600 transition">
                      Inactive
                    </div>
                  </label>
                </div>
                <p className="text-[10.5px] text-slate-500">
                  Active custom plans apply custom limits; Expired or Inactive
                  custom plans pause custom quotas.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Form Error Feedback */}
        {formError && (
          <div className="bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 text-xs font-semibold text-rose-700">
            {formError}
          </div>
        )}

        {/* Save & Back Actions */}
        <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onBack}
            disabled={saving}
            className="px-4 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-1.5 rounded-lg bg-[#0B2E7A] hover:bg-[#08225c] text-white text-xs font-bold shadow-2xs transition cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default memo(ManageRecruiterPlanView);
