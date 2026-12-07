import {
  memo,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
} from "react";
import { createPortal } from "react-dom";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  RotateCcw,
  Check,
} from "lucide-react";

const CUSTOM = "Custom";

const PRESETS = [
  { label: "1 Month", title: "1 Month (Valid for 30 days)", months: 1 },
  { label: "3 Months", title: "3 Months (Valid for 90 days)", months: 3 },
  { label: "6 Months", title: "6 Months (Valid for 180 days)", months: 6 },
  { label: "1 Year", title: "1 Year (Valid for 365 days)", months: 12 },
  { label: "2 Years", title: "2 Years Validity", months: 24 },
  { label: "Lifetime", title: "Lifetime / No Expiry", months: 120 },
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const POPUP_WIDTH = 360;
const POPUP_HEIGHT = 480; // used until the real height can be measured
const GAP = 8;
const MARGIN = 12;

const pad = (n) => String(n).padStart(2, "0");

// Local-time formatter (toISOString can shift the date by a day in IST)
const toYMD = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const YMD_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/;

// Accepts "2026-12-31" or "2026-12-31T00:00:00.000Z". Anything else is treated as empty.
const normalizeYMD = (s) => {
  const m = YMD_PATTERN.exec(typeof s === "string" ? s.trim() : "");
  return m ? `${m[1]}-${m[2]}-${m[3]}` : "";
};

const fromYMD = (s) => {
  const m = YMD_PATTERN.exec(typeof s === "string" ? s.trim() : "");
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
};

const prettyDate = (s) => {
  const d = fromYMD(s);
  return d
    ? d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    : "";
};

const dayClass = (isSelected, isPast, isToday) => {
  if (isSelected) return "bg-[#005DF6] text-white font-medium";
  if (isPast) return "text-slate-300 cursor-not-allowed";
  if (isToday) return "text-[#005DF6] font-medium bg-white hover:bg-blue-100 cursor-pointer";
  return "text-slate-700 font-normal hover:bg-white cursor-pointer";
};

const ExpiryDatePicker = memo(function ExpiryDatePicker({
  id,
  value: rawValue,
  onChange,
  placement = "bottom", // preferred side: "bottom" | "top" (flips if there is no room)
}) {
  const value = normalizeYMD(rawValue);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value || "");
  const [viewDate, setViewDate] = useState(() => fromYMD(value) || new Date());
  const [activeOption, setActiveOption] = useState(null);
  const [pos, setPos] = useState({ top: 0, left: 0, width: POPUP_WIDTH, openUp: false });
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const popRef = useRef(null);

  // Place the popup next to the field, inside the screen, flipping up or down
  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const width = Math.min(POPUP_WIDTH, window.innerWidth - MARGIN * 2);
    const height = popRef.current?.offsetHeight || POPUP_HEIGHT;

    const left = Math.max(MARGIN, Math.min(r.right - width, window.innerWidth - width - MARGIN));

    const spaceBelow = window.innerHeight - r.bottom - GAP - MARGIN;
    const spaceAbove = r.top - GAP - MARGIN;
    const openUp =
      placement === "top"
        ? spaceAbove >= height || spaceAbove >= spaceBelow
        : spaceBelow < height && spaceAbove > spaceBelow;

    const rawTop = openUp ? r.top - GAP - height : r.bottom + GAP;
    const top = Math.max(MARGIN, Math.min(rawTop, window.innerHeight - height - MARGIN));

    setPos({ top, left, width, openUp });
  }, [placement]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  // close when clicking outside (the popup lives in a portal, so check both)
  useEffect(() => {
    if (!open) return undefined;
    const handler = (e) => {
      const inField = wrapRef.current?.contains(e.target);
      const inPopup = popRef.current?.contains(e.target);
      if (!inField && !inPopup) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const today = useMemo(() => {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  // Always 42 cells (6 rows) so the popup height never changes between months
  const cells = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push({ key: `lead-${i}`, date: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      arr.push({ key: toYMD(date), date });
    }
    let trail = 0;
    while (arr.length < 42) {
      arr.push({ key: `trail-${trail}`, date: null });
      trail += 1;
    }
    return arr;
  }, [year, month]);

  const togglePicker = () => {
    if (open) {
      setOpen(false);
      return;
    }
    setDraft(value || "");
    setViewDate(fromYMD(value) || new Date());
    setActiveOption(null);
    setOpen(true);
  };

  const handlePreset = (p) => {
    const d = new Date();
    d.setMonth(d.getMonth() + p.months);
    setDraft(toYMD(d));
    setViewDate(d);
    setActiveOption(p.label);
  };

  const handleCustom = () => {
    setActiveOption(CUSTOM);
    setViewDate(fromYMD(draft) || new Date());
  };

  const handlePickDay = (d) => {
    setDraft(toYMD(d));
    setActiveOption(CUSTOM);
  };

  const goMonth = (delta) => setViewDate(new Date(year, month + delta, 1));

  const handleApply = () => {
    if (!draft) return;
    onChange(draft);
    setOpen(false);
  };

  const chipClass = (active) =>
    `h-9 rounded-lg border text-[11px] transition-colors cursor-pointer flex items-center justify-center gap-1 ${
      active
        ? "bg-[#005DF6] border-[#005DF6] text-white font-medium"
        : "bg-white border-slate-200 text-slate-600 font-normal hover:bg-slate-50"
    }`;

  const popup = (
    <div
      ref={popRef}
      data-placement={pos.openUp ? "top" : "bottom"}
      style={{ top: pos.top, left: pos.left, width: pos.width }}
      className="fixed z-[100] bg-white rounded-2xl border border-slate-200/80 shadow-2xl p-4 animate-in fade-in duration-150 font-['Inter',sans-serif]"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#005DF6] border border-blue-100 flex items-center justify-center">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800 tracking-tight">
              Select Expiry Date
            </h4>
            <p className="text-[11px] text-slate-400 font-normal">
              Choose a validity or pick a custom date
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Options: 4 per row (6 presets + Custom) */}
      <div className="grid grid-cols-4 gap-1.5 mb-3">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            title={p.title}
            onClick={() => handlePreset(p)}
            className={chipClass(activeOption === p.label)}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          title="Custom Date (Pick from calendar)"
          onClick={handleCustom}
          className={chipClass(activeOption === CUSTOM)}
        >
          <Calendar className="w-3 h-3" />
          Custom
        </button>
      </div>

      {/* Calendar: always visible, always 6 rows */}
      <div className="p-3 rounded-xl bg-blue-50/40 border border-blue-100">
        <div className="flex items-center justify-between mb-1">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => goMonth(-1)}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-white cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-slate-800">
            {MONTH_NAMES[month]} {year}
          </span>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => goMonth(1)}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-white cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-7">
          {WEEKDAYS.map((w) => (
            <span
              key={w}
              className="h-7 flex items-center justify-center text-[11px] text-slate-400 font-normal"
            >
              {w}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 grid-rows-6">
            {cells.map(({ key, date: d }) => {
            if (!d) return <span key={key} className="h-8" />;
            const isSelected = key === draft;
            const isToday = key === toYMD(today);
            const isPast = d < today;
            return (
              <button
                key={key}
                type="button"
                disabled={isPast}
                onClick={() => handlePickDay(d)}
                className={`h-8 w-8 mx-auto rounded-lg text-xs transition-colors ${dayClass(isSelected, isPast, isToday)}`}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected date */}
      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500 font-normal">
        <Calendar className="w-3.5 h-3.5 text-[#005DF6]" />
        <span>
          Expiry Date:{" "}
          <strong className="font-medium text-slate-700">
            {draft ? prettyDate(draft) : "Not set"}
          </strong>
        </span>
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            setDraft("");
            setActiveOption(null);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-normal text-slate-500 hover:text-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="px-4 py-2 rounded-lg text-xs font-normal text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            disabled={!draft}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#005DF6] hover:bg-[#004ECC] text-white text-xs font-medium shadow-xs transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Check className="w-3.5 h-3.5" />
            Apply
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative" ref={wrapRef}>
      {/* Trigger */}
      <button
        id={id}
        ref={triggerRef}
        type="button"
        onClick={togglePicker}
        className={`w-full h-11 px-3.5 rounded-xl border bg-white flex items-center justify-between gap-2 text-xs font-normal outline-none cursor-pointer transition-all ${
          open
            ? "border-[#005DF6] ring-1 ring-[#005DF6]/15"
            : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <Calendar className="w-4 h-4 text-[#005DF6] shrink-0" />
          <span className={value ? "text-slate-700" : "text-slate-400"}>
            {value ? prettyDate(value) : "Select expiry date"}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && createPortal(popup, document.body)}
    </div>
  );
});

export default ExpiryDatePicker;