import { buildProfilesRouter } from "./profiles.router.factory.js";
import {
  listInternshipProfiles,
  createInternshipProfile,
  updateInternshipProfile,
  deleteInternshipProfile,
} from "./internship-profiles.service.js";

export default buildProfilesRouter(
  {
    list: listInternshipProfiles,
    create: createInternshipProfile,
    update: updateInternshipProfile,
    remove: deleteInternshipProfile,
  },
  "Internship"
);
