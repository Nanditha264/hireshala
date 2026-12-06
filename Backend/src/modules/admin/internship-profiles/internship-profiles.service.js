import { PRICING_KEYS } from "../content-management/models/pricing-model.model.js";
import { createProfileService } from "./profile-service.factory.js";

export { MAX_PROFILES as MAX_INTERNSHIP_PROFILES } from "./profile-service.factory.js";

const service = createProfileService(PRICING_KEYS.INTERNSHIP_PROGRAM, "Internship Program");

export const listInternshipProfiles = service.listProfiles;
export const createInternshipProfile = service.createProfile;
export const updateInternshipProfile = service.updateProfile;
export const deleteInternshipProfile = service.deleteProfile;
