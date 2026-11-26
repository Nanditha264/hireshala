const PLAN_DEFINITIONS = Object.freeze({
  oneMonth: { durationMonths: 1, totalSessions: 2 },
  threeMonths: { durationMonths: 3, totalSessions: 5 },
  sixMonths: { durationMonths: 6, totalSessions: 10 },
  oneYear: { durationMonths: 12, totalSessions: 20 },
});

export const buildCareerGuidancePlans = (pricing) => {
  if (!pricing?.isActive || !pricing.plans || typeof pricing.plans !== "object") {
    return [];
  }

  return Object.entries(PLAN_DEFINITIONS).flatMap(([planId, definition]) => {
    const configuredPlan = pricing.plans[planId];
    const price = Number(configuredPlan?.price);

    if (
      !configuredPlan ||
      configuredPlan.isAvailable === false ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      return [];
    }

    const duration =
      definition.durationMonths === 1
        ? "1 Month"
        : `${definition.durationMonths} Months`;
    const name =
      configuredPlan.label?.trim() ||
      `${duration} Career Support`;

    return [
      {
        id: planId,
        planId,
        name,
        planName: name,
        price,
        duration,
        durationMonths: definition.durationMonths,
        totalSessions: definition.totalSessions,
        description: configuredPlan.description || "",
        features: Array.isArray(configuredPlan.features)
          ? configuredPlan.features
          : [],
        isAvailable: true,
      },
    ];
  });
};

export const addCalendarMonths = (value, months) => {
  const date = new Date(value);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const lastDay = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0,
  ).getDate();
  date.setDate(Math.min(day, lastDay));
  return date;
};

export const getPlanDurationMonths = (planId, duration) => {
  const knownDuration = PLAN_DEFINITIONS[planId]?.durationMonths;
  if (knownDuration) return knownDuration;

  const match = /\d+/.exec(String(duration || ""));
  if (!match) return 3;

  const value = Number(match[0]);
  return /year/i.test(String(duration)) ? value * 12 : value;
};

export const getPlanSessionLimit = (durationMonths, configuredLimit) => {
  const limit = Number(configuredLimit);
  if (Number.isInteger(limit) && limit > 0) return limit;

  return (
    { 1: 2, 3: 5, 6: 10, 12: 20 }[durationMonths] || 20
  );
};
