import Candidate from "../../../candidate/models/candidate.model.js";

/**
 * Loads the given students by id, with only the fields asked for, so a screen never pulls
 * in a student's whole profile. Gives back a map from id to student.
 */
export const loadCandidatesById = async (candidateIds, fields) => {
  const unique = [...new Set(candidateIds.map(String))];
  if (unique.length === 0) return new Map();

  const candidates = await Candidate.find({ _id: { $in: unique } })
    .select(fields)
    .lean();

  return new Map(candidates.map((candidate) => [String(candidate._id), candidate]));
};
