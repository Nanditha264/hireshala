import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  X,
  UserCheck,
  ClipboardCheck,
  BadgeCheck,
  Wallet,
  Clock,
  Copy,
  RefreshCw,
  CircleCheck,
  Hourglass,
  Landmark,
} from "lucide-react";
import { getCorporateLaunchpadStatus } from "../../../../../services/candidate/corporateLaunchpadServices";

// One colour family per status: the edge, the icon tile and the badge.
const STATUS_THEME = {
  PENDING: {
    edge: "from-amber-400 to-amber-300",
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    tile: "bg-amber-50 text-amber-600 ring-amber-100",
    dot: "bg-amber-500",
    soft: "bg-amber-50 text-amber-700",
    Icon: Clock,
  },
  ONGOING: {
    edge: "from-[#0052CC] to-sky-400",
    badge: "bg-blue-50 text-[#0B2E7A] ring-blue-200",
    tile: "bg-blue-50 text-[#0052CC] ring-blue-100",
    dot: "bg-[#0052CC]",
    soft: "bg-blue-50 text-[#0052CC]",
    Icon: BadgeCheck,
  },
  COMPLETED: {
    edge: "from-emerald-500 to-emerald-300",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    tile: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    dot: "bg-emerald-500",
    soft: "bg-emerald-50 text-emerald-700",
    Icon: Check,
  },
  REJECTED: {
    edge: "from-rose-500 to-rose-300",
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    tile: "bg-rose-50 text-rose-600 ring-rose-100",
    dot: "bg-rose-500",
    soft: "bg-rose-50 text-rose-700",
    Icon: X,
  },
};

// What the headline says for each status. Plain facts only: nothing here promises
// a date or a result the team has not given.
const HEADLINES = {
  PENDING: {
    title: "Your registration is with our team",
    text: "We are reviewing it. The decision will show up here as soon as it is made.",
  },
  ONGOING: {
    title: "You are approved",
    text: "Your registration has been approved and your enrollment is now active.",
  },
  COMPLETED: {
    title: "Your program payment is complete",
    text: "Every step of your registration has been completed.",
  },
  REJECTED: {
    title: "Your registration was not approved",
    text: "The team reviewed it and did not approve it this time. You can reach out through Help & Enquiry.",
  },
};

const STEP_ICONS = {
  registered: UserCheck,
  review: ClipboardCheck,
  decision: BadgeCheck,
  completed: Wallet,
};

// Shown when a step is hovered or focused. These only say what each step is.
const STEP_HINTS = {
  registered: "Your details and the registration fee were received.",
  review: "The Hireshala team looks at your registration.",
  decision: "The team's decision on your registration shows up here.",
  completed: "The program payment is recorded here once it is done.",
};

const formatDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

// The colour the green line fades into, by what the next step is.
const LINE_END_COLORS = { rejected: "#f43f5e", current: "#0052CC" };

// The line from one step to the next. It is solid and green once the step is finished,
// and fades into the colour of the step it leads to. From the step in progress onward it
// is dashed, because that part of the way has not been travelled yet.
const connectorStyle = (step, next, vertical) => {
  const direction = vertical ? "to bottom" : "to right";

  if (step.state === "done") {
    const end = LINE_END_COLORS[next?.state] || "#34d399";
    return { background: `linear-gradient(${direction}, #10b981, ${end})` };
  }

  if (step.state === "current") {
    return {
      background: `repeating-linear-gradient(${direction}, #94a3b8 0 6px, transparent 6px 11px)`,
    };
  }

  return { background: "#e2e8f0" };
};

function StepNode({ step }) {
  const Icon = STEP_ICONS[step.key] || Clock;
  const base =
    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-slate-50 transition-transform duration-200 group-hover:scale-110 group-focus-within:scale-110";

  if (step.state === "done") {
    return (
      <span className={`${base} bg-emerald-500 text-white shadow-md shadow-emerald-500/30`}>
        <Check size={15} strokeWidth={3} />
      </span>
    );
  }

  if (step.state === "rejected") {
    return (
      <span className={`${base} bg-rose-500 text-white shadow-md shadow-rose-500/30`}>
        <X size={15} strokeWidth={3} />
      </span>
    );
  }

  if (step.state === "current") {
    return (
      <span className={`${base} bg-[#0052CC] text-white shadow-md shadow-blue-600/30`}>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0052CC] opacity-20" />
        <Icon size={14} className="relative" />
      </span>
    );
  }

  return (
    <span className={`${base} border border-slate-200 bg-white text-slate-300`}>
      <Icon size={14} />
    </span>
  );
}

function Detail({ label, children, action }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5 text-xs">
      <span className="text-slate-400">{label}</span>
      <span className="truncate font-semibold text-slate-700">{children}</span>
      {action}
    </span>
  );
}

/**
 * Shown on the candidate's Corporate Launchpad page once they have registered:
 * the profile they chose, where their registration stands and the steps so far.
 * Renders nothing for anyone who has not registered, or if the status cannot be loaded.
 */
const formatRupees = (value) =>
  `\u20B9${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

// The amount worth showing under a step: what was paid at registration, and what is
// still due (or settled) on the program-payment step.
const stepAmount = (step, fees) => {
  if (!fees) return null;
  if (step.key === "registered" && step.state === "done" && fees.registrationPaid > 0) {
    return `${formatRupees(fees.registrationPaid)} paid`;
  }
  if (step.key === "completed" && fees.remaining > 0) {
    return `${formatRupees(fees.remaining)} remaining`;
  }
  return null;
};

function FeeChip({ icon: Icon, label, value, tone }) {
  return (
    <div
      className={`flex min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3 py-2 ring-1 ring-inset transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${tone.box}`}
    >
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${tone.icon}`}>
        <Icon size={16} strokeWidth={2.3} />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium leading-none text-slate-500">{label}</p>
        <p className={`mt-1 truncate text-[15px] font-bold leading-none ${tone.value}`}>{value}</p>
      </div>
    </div>
  );
}

function FeeSummary({ fees }) {
  const percent = Math.min(100, Math.round((fees.paid / fees.total) * 100));
  const cleared = fees.remaining <= 0;

  return (
    <div aria-label="Program fee summary" className="mb-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <FeeChip
          icon={CircleCheck}
          label="Amount Paid"
          value={<span className="font-bold">{formatRupees(fees.paid)}</span>}
          tone={{ box: "bg-emerald-50/70 ring-emerald-200/70", icon: "bg-emerald-100 text-emerald-600", value: "text-emerald-700" }}
        />
        <FeeChip
          icon={cleared ? BadgeCheck : Hourglass}
          label="Remaining Amount"
          value={formatRupees(fees.remaining)}
          tone={
            cleared
              ? { box: "bg-emerald-50/70 ring-emerald-200/70", icon: "bg-emerald-100 text-emerald-600", value: "text-emerald-700" }
              : { box: "bg-amber-50/70 ring-amber-200/70", icon: "bg-amber-100 text-amber-600", value: "text-amber-700" }
          }
        />
        <FeeChip
          icon={Landmark}
          label="Total Program Fee"
          value={formatRupees(fees.total)}
          tone={{ box: "bg-white ring-slate-200", icon: "bg-slate-100 text-slate-600", value: "text-slate-800" }}
        />
      </div>

      <div className="mt-2.5 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label="Program fee paid"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/80"
        >
          <div
            className={`launchpad-bar relative h-full rounded-full bg-gradient-to-r ${
              cleared ? "from-emerald-400 to-emerald-600" : "from-sky-400 to-[#0052CC]"
            }`}
            style={{ width: `${percent}%`, transformOrigin: "left", animation: "launchpadBar 900ms cubic-bezier(.2,.8,.2,1) both" }}
          >
            <span className="launchpad-shine absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          </div>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ring-inset ${
            cleared ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-blue-50 text-[#0052CC] ring-blue-200"
          }`}
        >
          {cleared ? "All dues cleared" : `${percent}% paid`}
        </span>
      </div>
    </div>
  );
}

export default function LaunchpadStatusCard({ onRegisteredChange }) {
  const [info, setInfo] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);
  const spinTimer = useRef(null);
  const mounted = useRef(true);

  // Asks for the status and gives back the data, or null when there is nothing to show.
  const fetchStatus = useCallback(async () => {
    try {
      const result = await getCorporateLaunchpadStatus();
      const data = result?.data?.data;
      return result?.success && data?.registered ? data : null;
    } catch {
      // The card is optional; the rest of the page works without it.
      return null;
    }
  }, []);

  useEffect(() => {
    mounted.current = true;

    const run = () => {
      void fetchStatus().then((data) => {
        if (mounted.current && data) setInfo(data);
      });
    };

    run();

    // Pick up a decision the admin made while this tab was open in the background.
    const onVisible = () => {
      if (document.visibilityState === "visible") run();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      mounted.current = false;
      document.removeEventListener("visibilitychange", onVisible);
      clearTimeout(copyTimer.current);
      clearTimeout(spinTimer.current);
    };
  }, [fetchStatus]);

  // Let the page know, so it can hide the register buttons once the candidate has registered.
  const isRegistered = Boolean(info);
  useEffect(() => {
    onRegisteredChange?.(isRegistered);
  }, [isRegistered, onRegisteredChange]);

  const refresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    const data = await fetchStatus();
    if (mounted.current && data) setInfo(data);
    // Keep the spinner visible for a moment so the click clearly did something.
    spinTimer.current = setTimeout(() => {
      if (mounted.current) setRefreshing(false);
    }, 500);
  };

  const copyId = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Copying is a convenience; if the browser refuses, nothing else is affected.
    }
  };

  if (!info) return null;

  const code = info.status?.code || "PENDING";
  const theme = STATUS_THEME[code] || STATUS_THEME.PENDING;
  const StatusIcon = theme.Icon;
  const headline = HEADLINES[code] || HEADLINES.PENDING;
  const steps = info.history || [];
  const doneCount = steps.filter((step) => step.state === "done").length;

  // Facts shown under the headline. A fact with no value is simply left out.
  const registeredOn = formatDate(steps.find((step) => step.key === "registered")?.date);
  const details = [
    info.selectedProfile && { label: "Profile", value: info.selectedProfile },
    info.selectedCandidateType && { label: "Candidate type", value: info.selectedCandidateType },
    info.enrollmentId && { label: "Enrollment ID", value: info.enrollmentId, copy: true },
    registeredOn && { label: "Registered on", value: registeredOn },
  ].filter(Boolean);

  return (
    <section
      aria-label="Your Corporate Launchpad registration"
      className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_6px_18px_-12px_rgba(15,23,42,0.2)] transition-shadow duration-300 hover:shadow-[0_14px_30px_-16px_rgba(15,23,42,0.3)]"
    >
      <style>{`
        @keyframes launchpadLineX { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes launchpadLineY { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        @keyframes launchpadBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes launchpadShine { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
        .launchpad-shine { animation: launchpadShine 2.4s ease-in-out 1s infinite; }
        @media (prefers-reduced-motion: reduce) { .launchpad-line, .launchpad-bar, .launchpad-shine { animation: none !important; } }
      `}</style>

      <span className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${theme.edge}`} />

      <div className="flex flex-col gap-3 px-5 py-4 pl-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            className={`mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset sm:flex ${theme.tile}`}
          >
            <StatusIcon size={19} strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-bold leading-snug tracking-tight text-slate-900">
              <span className="sr-only">Your registration: </span>
              {headline.title}
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{headline.text}</p>

            {details.length > 0 && (
              <dl className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                {details.map((item) => (
                  <Detail
                    key={item.label}
                    label={item.label}
                    action={
                      item.copy && (
                        <button
                          type="button"
                          onClick={() => copyId(item.value)}
                          aria-label={copied ? "Enrollment ID copied" : "Copy enrollment ID"}
                          title={copied ? "Copied" : "Copy"}
                          className={`inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md transition ${
                            copied
                              ? "bg-emerald-50 text-emerald-600"
                              : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          }`}
                        >
                          {copied ? <Check size={12} strokeWidth={3} /> : <Copy size={12} />}
                        </button>
                      )
                    }
                  >
                    {item.value}
                  </Detail>
                ))}
              </dl>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-row items-center gap-2.5 sm:flex-col sm:items-end sm:gap-1.5">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold ring-1 ring-inset ${theme.badge}`}
          >
            <span className={`h-2 w-2 rounded-full ${theme.dot}`} />
            {info.status?.label}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            {doneCount} of {steps.length} steps done
            <button
              type="button"
              onClick={refresh}
              disabled={refreshing}
              aria-label="Refresh status"
              title="Refresh status"
              className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-default"
            >
              <RefreshCw size={12} className={refreshing ? "animate-spin" : ""} />
            </button>
          </span>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 pl-6">
        {info.fees && <FeeSummary fees={info.fees} />}
        <ol className="grid grid-cols-1 lg:grid-flow-col lg:auto-cols-fr">
          {steps.map((step, index) => {
            const next = steps[index + 1];
            const hintId = `launchpad-step-hint-${step.key}`;

            return (
              <li
                key={step.key}
                className="group relative flex gap-3.5 pb-5 last:pb-0 lg:flex-col lg:gap-2.5 lg:pb-0 lg:pr-4"
              >
                <button
                  type="button"
                  aria-label={step.label}
                  aria-describedby={hintId}
                  className="relative z-10 flex w-fit shrink-0 cursor-default rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/50"
                >
                  <StepNode step={step} />
                </button>

                {next && (
                  <>
                    <span
                      aria-hidden="true"
                      className="launchpad-line absolute left-4 top-9 bottom-0 w-[3px] -translate-x-1/2 rounded-full lg:hidden"
                      style={{
                        ...connectorStyle(step, next, true),
                        transformOrigin: "top",
                        animation: `launchpadLineY 500ms ease-out ${index * 160}ms both`,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="launchpad-line absolute left-11 right-2 top-4 hidden h-[3px] -translate-y-1/2 rounded-full lg:block"
                      style={{
                        ...connectorStyle(step, next, false),
                        transformOrigin: "left",
                        animation: `launchpadLineX 600ms ease-out ${index * 160}ms both`,
                      }}
                    />
                  </>
                )}

                <div className="min-w-0 pt-0.5 lg:pt-0">
                  <p
                    className={`text-xs font-semibold leading-snug ${
                      step.state === "upcoming" ? "text-slate-400" : "text-slate-800"
                    }`}
                  >
                    {step.label}
                  </p>
                  {stepAmount(step, info.fees) && (
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-700">
                      {stepAmount(step, info.fees)}
                    </p>
                  )}
                  {formatDate(step.date) ? (
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500">{formatDate(step.date)}</p>
                  ) : (
                    step.state === "current" && (
                      <p className={`mt-1 inline-block rounded-full px-2 py-px text-[10.5px] font-semibold ${theme.soft}`}>
                        In progress
                      </p>
                    )
                  )}
                </div>

                <span
                  id={hintId}
                  role="tooltip"
                  className="pointer-events-none absolute left-12 top-0 z-20 w-52 translate-y-1 rounded-lg bg-slate-900 px-3 py-2 text-[11px] font-medium leading-snug text-white opacity-0 shadow-xl transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:bottom-full lg:left-0 lg:top-auto lg:mb-2"
                >
                  {STEP_HINTS[step.key]}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
