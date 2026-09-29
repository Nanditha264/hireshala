import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CalendarIcon } from "./Icons";

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// Breathing room between the panel and the edge of the window
const EDGE_GAP = 8;

// Shared button states, so the day cells and month cells stay in sync
const STATE_CLASS = {
  disabled: "text-[#C3C6D5] cursor-not-allowed",
  selected: "bg-[#012C95] text-white",
  normal: "text-[#31373F] hover:bg-[#F1F3F8]",
};

// Flat replacement for the nested ternary Sonar flagged
const stateClass = (isDisabled, isSelected) => {
  if (isDisabled) return STATE_CLASS.disabled;
  if (isSelected) return STATE_CLASS.selected;
  return STATE_CLASS.normal;
};

const pad = (n) => String(n).padStart(2, "0");
const toKey = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;

// "1998-07-04" -> { y: 1998, m: 7, d: 4 }. Plain string split rather than
// new Date(), so a timezone can never shift the day by one.
const splitDate = (str) => {
  const [y, m, d] = (str || "").split("-");
  return { y: Number(y) || 0, m: Number(m) || 0, d: Number(d) || 0 };
};

// Day 0 of the next month is the last day of this one — handles leap years.
const daysInMonth = (y, m) => new Date(y, m, 0).getDate();

const defaultMin = "1970-01-01";
const defaultMax = `${new Date().getFullYear() + 25}-12-31`;

function DobPicker({ name = "dob", value, onChange, min, max, error, disabled = false }) {
  const wrapRef = useRef(null);
  const panelRef = useRef(null);
  const yearListRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [showYears, setShowYears] = useState(false);

  // true = panel sits above the field, false = below
  const [dropUp, setDropUp] = useState(false);

  const effectiveMin = min || defaultMin;
  const effectiveMax = max || defaultMax;

  const sel = splitDate(value);
  const minD = splitDate(effectiveMin);
  const maxD = splitDate(effectiveMax);

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  // Which month the calendar is currently showing. Starts on the selected
  // date, or on current month/year if allowed.
  const [viewY, setViewY] = useState(() => {
    if (sel.y) return sel.y;
    if (maxD.y >= currentYear && minD.y <= currentYear) return currentYear;
    return maxD.y || currentYear;
  });
  const [viewM, setViewM] = useState(() => sel.m || currentMonth);

  useEffect(() => {
    if (value) {
      const parsed = splitDate(value);
      if (parsed.y && parsed.m) {
        setViewY(parsed.y);
        setViewM(parsed.m);
      }
    }
  }, [value]);

  // Close on click outside or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Decide up or down. useLayoutEffect (not useEffect) so the decision is
  // made before the browser paints — otherwise the panel visibly jumps.
  // Re-runs on showYears too, because the two views aren't the same height.
  useLayoutEffect(() => {
    if (!open) return;

    const decide = () => {
      const field = wrapRef.current?.getBoundingClientRect();
      const panelH = panelRef.current?.offsetHeight || 0;
      if (!field || !panelH) return;

      const roomBelow = window.innerHeight - field.bottom - EDGE_GAP;
      const roomAbove = field.top - EDGE_GAP;

      // Only flip up if below genuinely doesn't fit AND above fits better.
      setDropUp(roomBelow < panelH && roomAbove > roomBelow);
    };

    decide();

    // The field moves as the page scrolls or resizes, so re-check.
    // capture:true catches scrolling inside any parent container too.
    window.addEventListener("scroll", decide, true);
    window.addEventListener("resize", decide);
    return () => {
      window.removeEventListener("scroll", decide, true);
      window.removeEventListener("resize", decide);
    };
  }, [open, showYears]);

  // Put the current year in the middle of the list when it opens.
  // Setting scrollTop directly (instead of scrollIntoView) keeps the page
  // itself from jumping.
  useEffect(() => {
    if (!showYears || !yearListRef.current) return;
    const list = yearListRef.current;
    const active = list.querySelector('[data-active="true"]');
    if (active) list.scrollTop = active.offsetTop - list.clientHeight / 2 + active.clientHeight / 2;
  }, [showYears]);

  const years = [];
  for (let y = maxD.y; y >= minD.y; y--) years.push(y);

  // ISO strings compare correctly as plain text, so < and > are enough here.
  const outOfRange = (key) => (effectiveMin && key < effectiveMin) || (effectiveMax && key > effectiveMax);

  const monthDisabled = (y, m) =>
    outOfRange(toKey(y, m, daysInMonth(y, m))) && outOfRange(toKey(y, m, 1));

  const pickDay = (d) => {
    onChange({ target: { name, value: toKey(viewY, viewM, d) } });
    setOpen(false);
    setShowYears(false);
  };

  const goMonth = (step) => {
    let m = viewM + step;
    let y = viewY;
    if (m < 1) { m = 12; y -= 1; }
    if (m > 12) { m = 1; y += 1; }
    if (y < minD.y || y > maxD.y) return;
    setViewY(y);
    setViewM(m);
  };

  // Leading blanks so the 1st lands under the right weekday
  const leadBlanks = new Date(viewY, viewM - 1, 1).getDay();
  const totalDays = daysInMonth(viewY, viewM);

  const cell =
    "h-9 w-9 rounded-lg text-sm flex items-center justify-center transition-colors";

  return (
    <div className="relative" ref={wrapRef}>
      {/* Trigger — styled to match the other inputs on the form */}
      <button
        type="button"
  disabled={disabled}
  onClick={() => {
    if (!disabled) {
      setOpen((o) => !o);
    }
  }}
       className={`w-full h-12 md:h-[46px] border border-[#C3C6D5] rounded-lg pl-9 pr-4
  text-base md:text-[15px] text-left outline-none relative
  ${
    disabled
      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
      : "bg-white text-[#31373F] cursor-pointer focus:border-[#012C95]"
  }`}
      >
        <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
          <CalendarIcon className="w-[16px] h-[16px] text-[#64748B]" />
        </span>
        <span className={sel.y ? "text-[#31373F]" : "text-[#9AA1B1]"}>
          {sel.y ? `${pad(sel.d)} ${MONTHS_LONG[sel.m - 1]} ${sel.y}` : "Select date"}
        </span>
      </button>

      {open && (
        <div
          ref={panelRef}
          // top-full / bottom-full is the whole flip. Everything else is fixed.
          className={`absolute z-30 w-[290px] max-w-[calc(100vw-2rem)] bg-white
                      border border-[#C3C6D5] rounded-xl shadow-lg p-3
                      ${dropUp ? "bottom-full mb-1" : "top-full mt-1"}`}
        >
          {/* Header — click the label to switch between day view and year/month view */}
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => setShowYears((s) => !s)}
              className="text-sm font-semibold text-[#171E21] px-2 py-1 rounded-md hover:bg-[#F1F3F8]"
            >
              {MONTHS_LONG[viewM - 1]}, {viewY} <span className="text-[10px]">▾</span>
            </button>

            {!showYears && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() => goMonth(-1)}
                  className="h-8 w-8 rounded-md text-[#64748B] hover:bg-[#F1F3F8]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => goMonth(1)}
                  className="h-8 w-8 rounded-md text-[#64748B] hover:bg-[#F1F3F8]"
                >
                  ›
                </button>
              </div>
            )}
          </div>

          {showYears ? (
            <>
              {/* Ordinary overflow-y-auto div, so the scrollbar behaves like
                  any other scrollbar on the page. */}
              <div
                ref={yearListRef}
                className="max-h-[160px] overflow-y-auto border border-[#E5E8F0] rounded-lg mb-2"
              >
                {years.map((y) => (
                  <button
                    key={y}
                    type="button"
                    data-active={y === viewY}
                    onClick={() => setViewY(y)}
                    className={`w-full text-left px-3 py-2 text-sm ${stateClass(false, y === viewY)}`}
                  >
                    {y}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-1">
                {MONTHS_SHORT.map((label, i) => {
                  const m = i + 1;
                  const disabled = monthDisabled(viewY, m);
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={disabled}
                      onClick={() => { setViewM(m); setShowYears(false); }}
                      className={`h-9 rounded-lg text-sm ${stateClass(disabled, m === viewM)}`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-7 gap-1 mb-1">
                {WEEKDAYS.map((w) => (
                  <div key={w} className="h-7 flex items-center justify-center text-xs text-[#9AA1B1]">
                    {w}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: leadBlanks }, (_, i) => <div key={`blank-${leadBlanks}-${i}`} />)}

                {Array.from({ length: totalDays }, (_, i) => i + 1).map((d) => {
                  const key = toKey(viewY, viewM, d);
                  return (
                    <button
                      key={d}
                      type="button"
                      disabled={outOfRange(key)}
                      onClick={() => pickDay(d)}
                      className={`${cell} ${stateClass(outOfRange(key), key === value)}`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

export default DobPicker;