import { buildProfilesRouter } from "../internship-profiles/profiles.router.factory.js";
import {
  listLaunchpadProfiles,
  createLaunchpadProfile,
  updateLaunchpadProfile,
  deleteLaunchpadProfile,
} from "./launchpad-profiles.service.js";

export default buildProfilesRouter(
  {
    list: listLaunchpadProfiles,
    create: createLaunchpadProfile,
    update: updateLaunchpadProfile,
    remove: deleteLaunchpadProfile,
  },
  "Corporate Launchpad"
);
