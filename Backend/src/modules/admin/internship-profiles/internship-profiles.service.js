import mongoose from "mongoose";
import PricingModel, { PRICING_KEYS } from "../content-management/models/pricing-model.model.js";
import ApiError from "../../../utils/apiError.util.js";

export const MAX_INTERNSHIP_PROFILES = 30;

const KEY = PRICING_KEYS.INTERNSHIP_PROGRAM;
const sameName = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

const loadRecord = async () => PricingModel.findOne({ key: KEY }).select("profiles createdAt").lean();

// Profiles saved before this page existed have no id, created date or active flag.
// Fill those in once and save them, so every profile can be edited by id.
const withIdentity = (profiles, fallbackDate) => {
  let changed = false;
  const result = (profiles || []).map((profile) => {
    const missing = !profile._id || !profile.createdAt || typeof profile.isActive !== "boolean";
    if (missing) changed = true;
    return {
      _id: profile._id || new mongoose.Types.ObjectId(),
      profileName: profile.profileName,
      locationAndWorkmode: profile.locationAndWorkmode || "",
      description: profile.description || "",
      isActive: typeof profile.isActive === "boolean" ? profile.isActive : true,
      createdAt: profile.createdAt || fallbackDate || new Date(),
    };
  });
  return { result, changed };
};

const saveProfiles = async (profiles) => {
  await PricingModel.updateOne({ key: KEY }, { $set: { profiles } });
};

const loadProfiles = async ({ required = false } = {}) => {
  const record = await loadRecord();
  if (!record) {
    if (required) throw new ApiError(404, "Internship Program pricing record not found.");
    return [];
  }
  const { result, changed } = withIdentity(record.profiles, record.createdAt);
  if (changed) await saveProfiles(result);
  return result;
};

const present = (profile) => ({
  id: String(profile._id),
  profileName: profile.profileName,
  locationAndWorkmode: profile.locationAndWorkmode,
  description: profile.description,
  isActive: profile.isActive,
  createdAt: profile.createdAt,
});

export const listInternshipProfiles = async ({ search = "", status = "all" } = {}) => {
  const profiles = await loadProfiles();
  const term = String(search || "").trim().toLowerCase();

  return profiles
    .filter((profile) => {
      if (status === "active" && !profile.isActive) return false;
      if (status === "inactive" && profile.isActive) return false;
      if (!term) return true;
      return [profile.profileName, profile.locationAndWorkmode, profile.description]
        .join(" ")
        .toLowerCase()
        .includes(term);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map(present);
};

export const createInternshipProfile = async (input) => {
  const profiles = await loadProfiles({ required: true });

  if (profiles.length >= MAX_INTERNSHIP_PROFILES) {
    throw new ApiError(400, `You can have at most ${MAX_INTERNSHIP_PROFILES} profiles.`);
  }
  if (profiles.some((profile) => sameName(profile.profileName, input.profileName))) {
    throw new ApiError(409, "A profile with this name already exists.");
  }

  const created = {
    _id: new mongoose.Types.ObjectId(),
    profileName: input.profileName,
    locationAndWorkmode: input.locationAndWorkmode || "",
    description: input.description || "",
    isActive: true,
    createdAt: new Date(),
  };
  await saveProfiles([...profiles, created]);
  return present(created);
};

const findIndex = (profiles, profileId) => {
  const index = profiles.findIndex((profile) => String(profile._id) === String(profileId));
  if (index === -1) throw new ApiError(404, "Profile not found.");
  return index;
};

export const updateInternshipProfile = async (profileId, changes) => {
  const profiles = await loadProfiles({ required: true });
  const index = findIndex(profiles, profileId);

  if (
    changes.profileName !== undefined &&
    profiles.some((profile, i) => i !== index && sameName(profile.profileName, changes.profileName))
  ) {
    throw new ApiError(409, "A profile with this name already exists.");
  }

  const next = { ...profiles[index] };
  for (const field of ["profileName", "locationAndWorkmode", "description", "isActive"]) {
    if (changes[field] !== undefined) next[field] = changes[field];
  }
  const updated = profiles.map((profile, i) => (i === index ? next : profile));
  await saveProfiles(updated);
  return present(next);
};

export const deleteInternshipProfile = async (profileId) => {
  const profiles = await loadProfiles({ required: true });
  const index = findIndex(profiles, profileId);
  await saveProfiles(profiles.filter((_, i) => i !== index));
};
