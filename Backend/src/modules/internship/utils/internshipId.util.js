import InternshipCounter from "../models/internshipCounter.model.js";
import { createSequenceIdGenerator } from "../../../utils/sequenceId.util.js";

const {
  formatId: formatInternshipId,
  generateId: generateInternshipId,
  backfillLegacyIds: backfillLegacyInternshipIds,
} = createSequenceIdGenerator({
  counterModel: InternshipCounter,
  counterKey: "INTERNSHIP_ID",
  prefix: "HSPI",
  getModel: async () => (await import("../models/internship.model.js")).default,
  idField: "internshipId",
  entityLabel: "internship",
  buildMissingFilter: (field) => ({
    $or: [
      { [field]: { $exists: false } },
      { [field]: null },
      { [field]: "" },
    ],
  }),
});

export { formatInternshipId, generateInternshipId, backfillLegacyInternshipIds };
