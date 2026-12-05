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
  disabled: "text-[#94A3B8] opacity-35 cursor-not-allowed pointer-events-none",
  selected: "bg-[#155EEF] text-white font-semibold shadow-sm",
  normal: "text-[#1E293B] font-medium hover:bg-blue-50 hover:text-[#155EEF]",
};

// Flat replacement for the nested ternary Sonar flagged
const stateClass = (isDisabled, isSelected) => {
  if (isDisabled) return STATE_CLASS.disabled;
  if (isSelected) return STATE_CLASS.selected;
  return STATE_CLASS.normal;
};

const pad = (n) => String(n).padStart(2, "0");
const toKey = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;

// "1998-07-04" or "1998-07-04T00:00:00.000Z" -> { y: 1998, m: 7, d: 4 }.
// Plain string split rather than new Date(), so a timezone can never shift the day by one.
const splitDate = (str) => {
  if (!str || typeof str !== "string") return { y: 0, m: 0, d: 0 };
  const datePart = str.trim().slice(0, 10);
  const parts = datePart.split("-");
  if (parts.length < 3) return { y: 0, m: 0, d: 0 };
  const y = Number(parts[0]) || 0;
  const m = Number(parts[1]) || 0;
  const d = Number(parts[2]) || 0;
  return { y, m, d };
};

// Day 0 of the next month is the last day of this one — handles leap years.
const daysInMonth = (y, m) => new Date(y, m, 0).getDate();

function DobPicker({ name = "dob", value, onChange, min, max, error, disabled = false }) {
  const wrapRef = useRef(null);
  const panelRef = useRef(null);
  const yearListRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [showYears, setShowYears] = useState(false);
  const [dropUp, setDropUp] = useState(false);

  const today = new Date();
  const currentY = today.getFullYear();
  const currentM = today.getMonth() + 1;

  const sel = splitDate(value);
  const minD = splitDate(min);
  const maxD = splitDate(max);
  const minKey = minD.y && minD.m && minD.d ? toKey(minD.y, minD.m, minD.d) : "";
  const maxKey = maxD.y && maxD.m && maxD.d ? toKey(maxD.y, maxD.m, maxD.d) : "";

  // Priority fallback for view month/year:
  // selected date -> valid max date -> valid min date -> current date
  const getFallbackY = () => {
    if (sel.y) return sel.y;
    if (maxD.y) return maxD.y;
    if (minD.y) return minD.y;
    return currentY;
  };

  const getFallbackM = () => {
    if (sel.y && sel.m) return sel.m;
    if (maxD.y && maxD.m) return maxD.m;
    if (minD.y && minD.m) return minD.m;
    return currentM;
  };

  const [viewY, setViewY] = useState(getFallbackY);
  const [viewM, setViewM] = useState(getFallbackM);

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

  // Decide up or down positioning
  useLayoutEffect(() => {
    if (!open) return;

    const decide = () => {
      const field = wrapRef.current?.getBoundingClientRect();
      const panelH = panelRef.current?.offsetHeight || 0;
      if (!field || !panelH) return;

      const roomBelow = window.innerHeight - field.bottom - EDGE_GAP;
      const roomAbove = field.top - EDGE_GAP;

      setDropUp(roomBelow < panelH && roomAbove > roomBelow);
    };

    decide();

    window.addEventListener("scroll", decide, true);
    window.addEventListener("resize", decide);
    return () => {
      window.removeEventListener("scroll", decide, true);
      window.removeEventListener("resize", decide);
    };
  }, [open, showYears]);

  // Scroll active year into center when year list is shown
  useEffect(() => {
    if (!showYears || !yearListRef.current) return;
    const list = yearListRef.current;
    const active = list.querySelector('[data-active="true"]');
    if (active) list.scrollTop = active.offsetTop - list.clientHeight / 2 + active.clientHeight / 2;
  }, [showYears]);

  // Safely compute range of years
  const startYear = maxD.y || (currentY + 10);
  const endYear = minD.y || 1950;
  const startY = Math.max(startYear, endYear);
  const endY = Math.min(startYear, endYear);

  const years = [];
  for (let y = startY; y >= endY; y--) {
    years.push(y);
  }

  // ISO strings compare correctly as plain text, so < and > are enough here.
  const outOfRange = (key) => (minKey && key < minKey) || (maxKey && key > maxKey);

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

    if (minD.y && y < minD.y) return;
    if (maxD.y && y > maxD.y) return;
    if (monthDisabled(y, m)) return;

    setViewY(y);
    setViewM(m);
  };

  // Safe month index (0 to 11) for MONTHS_LONG display
  const safeMIndex = Math.max(0, Math.min(11, (viewM || 1) - 1));

  // Leading blanks so the 1st lands under the right weekday
  const leadBlanks = new Date(viewY || currentY, safeMIndex, 1).getDay();
  const totalDays = daysInMonth(viewY || currentY, (viewM || 1));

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
            if (!open) {
              setViewY(getFallbackY());
              setViewM(getFallbackM());
            }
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
          {sel.y && sel.m && sel.d ? `${pad(sel.d)} ${MONTHS_LONG[Math.max(0, Math.min(11, sel.m - 1))]} ${sel.y}` : "Select date"}
        </span>
      </button>

      {open && (
        <div
          ref={panelRef}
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
              {MONTHS_LONG[safeMIndex]}, {viewY || currentY} <span className="text-[10px]">▾</span>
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
                  const isDisabled = monthDisabled(viewY, m);
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => { setViewM(m); setShowYears(false); }}
                      className={`h-9 rounded-lg text-sm ${stateClass(isDisabled, m === viewM)}`}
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