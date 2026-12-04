const SHORT_MONTHS = Object.freeze([
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]);

const WEEKDAYS_MON_FIRST = Object.freeze([
  "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun",
]);

const pad2 = (value) => String(value).padStart(2, "0");

const buildCountMap = (entries = [], pattern) => {
  const map = new Map();
  if (!Array.isArray(entries)) return map;
  for (const item of entries) {
    const key = typeof item?._id === "string" ? item._id.trim() : "";
    if (pattern.test(key)) {
      map.set(key, (map.get(key) || 0) + (Number(item?.count) || 0));
    }
  }
  return map;
};

const formatDateKey = (date) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

const formatMonthKey = (date) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;

const buildThisYearMonths = (monthMap, year) =>
  SHORT_MONTHS.map((monthName, idx) => {
    const key = `${year}-${pad2(idx + 1)}`;
    return {
      key,
      shortLabel: monthName,
      fullLabel: `${monthName} ${year}`,
      count: monthMap.get(key) || 0,
      showTick: true,
    };
  });

const buildRollingTwelveMonths = (monthMap, now) => {
  const startMonthDate = new Date(now.getFullYear(), now.getMonth() - 11, 1);
  const endMonthDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const spansMultipleYears = startMonthDate.getFullYear() !== endMonthDate.getFullYear();

  const points = Array.from({ length: 12 }, (_, idx) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (11 - idx), 1);
    const yr = d.getFullYear();
    const mIdx = d.getMonth();
    const monthName = SHORT_MONTHS[mIdx];
    const key = formatMonthKey(d);
    const shortLabel =
      spansMultipleYears && mIdx === 0
        ? `${monthName} '${String(yr).slice(-2)}`
        : monthName;

    return {
      key,
      shortLabel,
      fullLabel: `${monthName} ${yr}`,
      count: monthMap.get(key) || 0,
      showTick: true,
    };
  });

  return {
    points,
    subtitle: spansMultipleYears
      ? "Monthly breakdown (Last 12 months)"
      : `Monthly breakdown (${endMonthDate.getFullYear()})`,
  };
};

const buildThisWeekDays = (dayMap, now) => {
  const dayOfWeek = now.getDay();
  const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - diffToMonday);

  return WEEKDAYS_MON_FIRST.map((weekday, idx) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
    const key = formatDateKey(d);
    return {
      key,
      shortLabel: weekday,
      fullLabel: `${weekday}, ${pad2(d.getDate())} ${SHORT_MONTHS[d.getMonth()]} ${d.getFullYear()}`,
      count: dayMap.get(key) || 0,
      showTick: true,
    };
  });
};

const buildThisMonthDays = (dayMap, now) => {
  const year = now.getFullYear();
  const monthIdx = now.getMonth();
  const monthName = SHORT_MONTHS[monthIdx];
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();

  return Array.from({ length: daysInMonth }, (_, idx) => {
    const dayNum = idx + 1;
    const key = `${year}-${pad2(monthIdx + 1)}-${pad2(dayNum)}`;
    const showTick =
      dayNum === 1 || (dayNum % 5 === 0 && dayNum <= 25) || dayNum === daysInMonth;

    return {
      key,
      shortLabel: String(dayNum),
      fullLabel: `${pad2(dayNum)} ${monthName} ${year}`,
      count: dayMap.get(key) || 0,
      showTick,
    };
  });
};

/**
 * Builds complete, gap-free registration trend series (all 12 months or daily buckets)
 * for the Student Accounts analytics bar chart.
 */
export const buildRegistrationTrendData = (
  analyticsData,
  selectedPeriod = "all",
  now = new Date()
) => {
  const monthMap = buildCountMap(analyticsData?.registrationsByMonth, /^\d{4}-\d{2}$/);
  const hasDailySeries = Array.isArray(analyticsData?.registrationsByDay);
  const dayMap = buildCountMap(analyticsData?.registrationsByDay, /^\d{4}-\d{2}-\d{2}$/);
  const period = String(selectedPeriod || "all").toLowerCase();

  let points;
  let subtitle;
  let isDaily = false;

  if (period === "this_week" && hasDailySeries) {
    points = buildThisWeekDays(dayMap, now);
    subtitle = "Daily breakdown (This week)";
    isDaily = true;
  } else if (period === "this_month" && hasDailySeries) {
    points = buildThisMonthDays(dayMap, now);
    subtitle = `Daily breakdown (${SHORT_MONTHS[now.getMonth()]} ${now.getFullYear()})`;
    isDaily = true;
  } else if (period === "this_week" || period === "this_month") {
    const key = formatMonthKey(now);
    const label = `${SHORT_MONTHS[now.getMonth()]} ${now.getFullYear()}`;
    points = [
      {
        key,
        shortLabel: SHORT_MONTHS[now.getMonth()],
        fullLabel: label,
        count: monthMap.get(key) || 0,
        showTick: true,
      },
    ];
    subtitle = period === "this_week" ? "This week" : label;
  } else if (period === "this_year") {
    const year = now.getFullYear();
    points = buildThisYearMonths(monthMap, year);
    subtitle = `Monthly breakdown (${year})`;
  } else {
    const rolling = buildRollingTwelveMonths(monthMap, now);
    points = rolling.points;
    subtitle = rolling.subtitle;
  }

  const totalCount = points.reduce((sum, item) => sum + item.count, 0);
  return { points, subtitle, totalCount, isDaily };
};

/**
 * Computes clean even Y-axis scale and tick values [max, mid, 0] for registration bars.
 */
export const computeTrendScale = (points = []) => {
  const maxCount = Math.max(0, ...points.map((p) => Number(p?.count) || 0));
  if (maxCount === 0) {
    return { maxScale: 4, ticks: [4, 2, 0] };
  }
  if (maxCount === 1) {
    return { maxScale: 2, ticks: [2, 1, 0] };
  }
  const maxScale = maxCount % 2 === 0 ? maxCount : maxCount + 1;
  return { maxScale, ticks: [maxScale, maxScale / 2, 0] };
};

/**
 * Maps a bucket count to a visual percentage height within the plot area.
 */
export const getBarHeightPercent = (count, maxScale) => {
  if (!count || count <= 0 || !maxScale || maxScale <= 0) {
    return 0;
  }
  return Math.min(100, Math.max(8, Math.round((count / maxScale) * 100)));
};
