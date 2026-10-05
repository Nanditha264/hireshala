import User from "../../auth/models/user.model.js";

const preferenceProjection = "emailPreferences";

export const findEmailPreferencesByUserId = async (userId) =>
  User.findById(userId).select(preferenceProjection).lean();

export const updateEmailPreferencesByUserId = async (userId, preferences) => {
  const updates = Object.fromEntries(
    Object.entries(preferences).map(([key, value]) => [`emailPreferences.${key}`, value]),
  );

  return User.findByIdAndUpdate(
    userId,
    { $set: updates },
    { new: true, runValidators: true },
  )
    .select(preferenceProjection)
    .lean();
};
