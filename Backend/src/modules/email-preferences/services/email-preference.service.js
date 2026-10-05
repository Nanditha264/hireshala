import ApiError from "../../../utils/apiError.util.js";
import {
  DEFAULT_EMAIL_PREFERENCES,
  EMAIL_PREFERENCE_CATEGORY_FIELDS,
} from "../email-preference.constants.js";
import {
  findEmailPreferencesByUserId,
  updateEmailPreferencesByUserId,
} from "../repositories/email-preference.repository.js";

export const normalizeEmailPreferences = (preferences) => ({
  ...DEFAULT_EMAIL_PREFERENCES,
  ...(preferences ?? DEFAULT_EMAIL_PREFERENCES),
});

export const getEmailPreferencesService = async (userId) => {
  const user = await findEmailPreferencesByUserId(userId);
  if (!user) throw new ApiError(404, "User not found.");

  return normalizeEmailPreferences(user.emailPreferences);
};

export const updateEmailPreferencesService = async (userId, preferences) => {
  const user = await updateEmailPreferencesByUserId(userId, preferences);
  if (!user) throw new ApiError(404, "User not found.");

  return normalizeEmailPreferences(user.emailPreferences);
};

export const isEmailCategoryEnabledForUser = async (userId, category) => {
  const field = EMAIL_PREFERENCE_CATEGORY_FIELDS[category];
  if (!field) throw new ApiError(500, "Unknown email preference category.");

  const preferences = await getEmailPreferencesService(userId);
  return preferences[field];
};
