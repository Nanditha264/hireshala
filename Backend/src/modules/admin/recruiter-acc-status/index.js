 import express from "express";

import recruiterRoutes from "./routes/recruiter.routes.js";

const router = express.Router();

router.use("/", recruiterRoutes);

export default router;