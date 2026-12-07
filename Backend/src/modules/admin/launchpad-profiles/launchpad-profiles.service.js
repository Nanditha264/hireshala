import { PRICING_KEYS } from "../content-management/models/pricing-model.model.js";
import { createProfileService } from "../internship-profiles/profile-service.factory.js";

const service = createProfileService(PRICING_KEYS.CAREER_LAUNCHPAD, "Corporate Launchpad");

export const listLaunchpadProfiles = service.listProfiles;
export const createLaunchpadProfile = service.createProfile;
export const updateLaunchpadProfile = service.updateProfile;
export const deleteLaunchpadProfile = service.deleteProfile;
