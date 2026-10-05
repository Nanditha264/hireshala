/**
 * ------------------------------------------------------------------
 * Dashboard Utils
 * ------------------------------------------------------------------
 * Period resolution + growth calculation helpers shared by every
 * dashboard analytics endpoint (revenue, enrollment analytics, etc).
 * All date math is done in UTC to avoid server-timezone drift.
 * ------------------------------------------------------------------
 */

export const PERIODS = Object.freeze({
  THIS_MONTH: "THIS_MONTH",
  THIS_YEAR: "THIS_YEAR",
  CUSTOM: "CUSTOM",
});

/**
 * Resolves a { period, startDate, endDate } query into a concrete
 * current range plus the immediately-preceding period of equal
 * length, for "previous period" comparisons.
 *
 * - THIS_MONTH  -> current calendar month, previous = last calendar month
 * - THIS_YEAR   -> current calendar year, previous = last calendar year
 * - CUSTOM      -> [startDate, endDate] inclusive, previous = same
 *                  duration immediately before startDate
 */
export const resolvePeriodRange = ({ period, startDate, endDate } = {}) => {
  const now = new Date();
  let start;
  let end;

  if (period === PERIODS.THIS_YEAR) {
    start = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
    end = new Date(Date.UTC(now.getUTCFullYear() + 1, 0, 1));
  } else if (period === PERIODS.CUSTOM) {
    start = new Date(`${startDate}T00:00:00.000Z`);
    end = new Date(`${endDate}T00:00:00.000Z`);
    end.setUTCDate(end.getUTCDate() + 1); // make endDate inclusive
  } else {
    // default: THIS_MONTH
    start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  }

  const durationMs = end - start;
  const previousEnd = new Date(start);
  const previousStart = new Date(start - durationMs);

  
  return { start, end, previousStart, previousEnd };
};

/**
 * Resolves an optional "YYYY-MM-DD" date string into a single-day
 * [start, end) UTC range. Defaults to "today" when no date is given.
 */
export const resolveDayRange = (dateStr) => {
  const base = dateStr ? new Date(`${dateStr}T00:00:00.000Z`) : new Date();
  const start = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate()));
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);
  return { start, end };
};

/**
 * Percentage change from `previous` to `current`, rounded to 2 decimals.
 * previous = 0 is treated as +100% growth if current > 0, else 0%.
 */
export const calcGrowthPercentage = (current, previous) => {
  const cur = Number(current) || 0;
  const prev = Number(previous) || 0;

  if (prev === 0) return cur === 0 ? 0 : 100;

  return Number((((cur - prev) / prev) * 100).toFixed(2));
};

export const round2 = (value) => Number((Number(value) || 0).toFixed(2));

export default {
  PERIODS,
  resolvePeriodRange,
  resolveDayRange,
  calcGrowthPercentage,
  round2,
};
