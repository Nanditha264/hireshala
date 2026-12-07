import JobCounter from "../models/jobCounter.model.js";
import { createSequenceIdGenerator } from "../../../utils/sequenceId.util.js";

const {
  formatId: formatJobId,
  generateId: generateJobId,
  backfillLegacyIds: backfillLegacyJobIds,
} = createSequenceIdGenerator({
  counterModel: JobCounter,
  counterKey: "JOB_ID",
  prefix: "HSPJ",
  getModel: async () => (await import("../models/job.model.js")).default,
  idField: "jobId",
  entityLabel: "job",
});

export { formatJobId, generateJobId, backfillLegacyJobIds };
