import express from "express";
import securityRouter from "./security.routes.js";
import generalRouter from "./general.routes.js";
import emailRouter from "./smtpEmailConfig.routes.js";
const settingsRouter = express.Router();

settingsRouter.use("/general", generalRouter);
settingsRouter.use("/email", emailRouter);
settingsRouter.use("/security", securityRouter);
export default settingsRouter;