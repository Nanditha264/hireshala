import express from "express";
import securityRouter from "./security.routes.js";
import generalRouter from "./general.routes.js";
import emailRouter from "./smtpEmailConfig.routes.js";
import {
  getGeneralSettingsController,
  updateGeneralSettingsController,
} from "../controllers/platformGeneralSettings.controller.js";

const settingsRouter = express.Router();

settingsRouter.get("/", getGeneralSettingsController);
settingsRouter.put("/", updateGeneralSettingsController);
settingsRouter.patch("/", updateGeneralSettingsController);

settingsRouter.use("/general", generalRouter);
settingsRouter.use("/email", emailRouter);
settingsRouter.use("/security", securityRouter);

export default settingsRouter;
