export const buildDynamicPlans = (apiPlans) => {
  if (!Array.isArray(apiPlans)) return [];

  return apiPlans.flatMap((plan) => {
    const planId = plan?.planId || plan?.id;
    const durationMonths = Number(plan?.durationMonths);
    const price = Number(plan?.price);

    if (
      !planId ||
      plan.isAvailable === false ||
      !Number.isInteger(durationMonths) ||
      durationMonths <= 0 ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      return [];
    }

    const duration =
      plan.duration ||
      `${durationMonths} ${durationMonths === 1 ? "Month" : "Months"}`;
    const formattedPrice = `₹${price.toLocaleString("en-IN")}`;

    return [
      {
        ...plan,
        id: planId,
        planId,
        name: plan.name || plan.planName || `${duration} Career Support`,
        price: formattedPrice,
        priceAmount: price,
        billingText: durationMonths === 1 ? "/month" : "/plan",
        journeyText: `${durationMonths}-month`,
        accessTitle: `${duration} Access`,
        accessDesc: plan.description || `Ongoing support for ${duration}.`,
        supportDuration: duration,
        bannerText: `Get ${duration} of Career Support for just ${formattedPrice}.`,
        features: Array.isArray(plan.features) ? plan.features : [],
      },
    ];
  });
};
