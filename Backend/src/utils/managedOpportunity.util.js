/**
 * Build a MongoDB filter condition for managed (HireShala) vs direct-company
 * public opportunity queries.
 */
export const buildManagedOpportunityCondition = ({
  isManaged,
  postedByType,
  managedValue = "MANAGED_BY_HIRESHALA",
  directValue = "POSTED_DIRECTLY_BY_COMPANY",
} = {}) => {
  const wantManaged =
    postedByType === managedValue ||
    (postedByType === undefined && isManaged === true);
  if (wantManaged) {
    return {
      $or: [
        { isManaged: true },
        { postedByType: managedValue },
        { badge: /managed/i },
      ],
    };
  }

  const wantDirect =
    postedByType === directValue ||
    (postedByType === undefined && isManaged === false);
  if (wantDirect) {
    return {
      isManaged: { $ne: true },
      postedByType: { $ne: managedValue },
      badge: { $not: /managed/i },
    };
  }

  return null;
};
