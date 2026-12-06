import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { getSectionStatus } = await import(
  "../src/modules/candidate/helper/profileCompletion.helper.js"
);
const { default: Candidate } = await import(
  "../src/modules/candidate/models/candidate.model.js"
);
const { default: candidateRepository } = await import(
  "../src/modules/candidate/repositories/candidate.repository.js"
);
const { default: candidateService } = await import(
  "../src/modules/candidate/services/candidate.service.js"
);
const { default: User } = await import("../src/modules/auth/models/user.model.js");
test("completed education credentials do not require language entries", () => {
  assert.equal(
    getSectionStatus({
      academics: {
        schoolEducation: {
          tenth: { percentageRange: "Above 60%" },
          twelfthOrDiploma: {
            type: "12th Standard",
            percentageRange: "Above 60%",
          },
        },
        higherEducation: {
          collegeName: "Example College",
          collegeLocation: "Example City",
          degree: "Bachelor of Technology",
          branch: "Computer Science",
          passingYear: 2025,
        },
        languages: [],
      },
    }).academics,
    true,
  );
});

test("education remains incomplete when required education credentials are missing", () => {
  assert.equal(
    getSectionStatus({
      academics: {
        schoolEducation: {
          tenth: { percentageRange: "Above 60%" },
        },
        higherEducation: {
          collegeName: "Example College",
          collegeLocation: "Example City",
          degree: "Bachelor of Technology",
          branch: "Computer Science",
          passingYear: 2025,
        },
      },
    }).academics,
    false,
  );
});

test("candidate with both experience flags false has a complete experience section", () => {
  assert.equal(
    getSectionStatus({
      experience: {
        hasInternshipExperience: false,
        internshipExperiences: [],
        hasFullTimeExperience: false,
        fullTimeExperiences: [],
      },
    }).experience,
    true,
  );
});

test("candidate with completed experience entries has a complete experience section", () => {
  assert.equal(
    getSectionStatus({
      experience: {
        hasInternshipExperience: true,
        internshipExperiences: [{ companyName: "Example", jobTitle: "Intern" }],
        hasFullTimeExperience: false,
        fullTimeExperiences: [],
      },
    }).experience,
    true,
  );
});

test("candidate with a true experience flag and no entries remains incomplete", () => {
  assert.equal(
    getSectionStatus({
      experience: {
        hasInternshipExperience: true,
        internshipExperiences: [],
        hasFullTimeExperience: false,
        fullTimeExperiences: [],
      },
    }).experience,
    false,
  );
});

test("candidate profile returns the persisted student ID from the populated user", async () => {
  const originalGetProfile = candidateRepository.getProfile;
  const originalFindOneAndUpdate = User.findOneAndUpdate;
  let persistedStudentId;
  User.findOneAndUpdate = async (_filter, update) => {
    persistedStudentId = update.$set.studentId;
    return { studentId: persistedStudentId };
  };
  candidateRepository.getProfile = async (userId) => ({
    _id: "candidate-id",
    userId: {
      _id: userId,
      email: "student@example.com",
      role: "student",
      async save() {
        return this;
      },
    },
    firstName: "Student",
    lastName: "Example",
  });

  try {
    const profile = await candidateService.getCandidateProfile("507f1f77bcf86cd7994390ab");

    assert.equal(persistedStudentId, "HS4390AB");
    assert.equal(profile.studentId, persistedStudentId);
    assert.equal(profile.userId.studentId, persistedStudentId);
    assert.notEqual(profile.studentId, profile.userId._id);
  } finally {
    candidateRepository.getProfile = originalGetProfile;
    User.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("candidate profile does not change an existing student ID", async () => {
  const originalGetProfile = candidateRepository.getProfile;
  const originalFindOneAndUpdate = User.findOneAndUpdate;
  User.findOneAndUpdate = async () => {
    assert.fail("existing student ID should not be reassigned");
  };
  candidateRepository.getProfile = async (userId) => ({
    _id: "candidate-id",
    userId: {
      _id: userId,
      email: "student@example.com",
      role: "candidate",
      studentId: "HS000123",
      async save() {
        return this;
      },
    },
    firstName: "Student",
    lastName: "Example",
  });

  try {
    const profile = await candidateService.getCandidateProfile("507f1f77bcf86cd7994390ab");

    assert.equal(profile.studentId, "HS000123");
    assert.equal(profile.userId.studentId, "HS000123");
    assert.notEqual(profile.studentId, profile.userId._id);
  } finally {
    candidateRepository.getProfile = originalGetProfile;
    User.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("concurrent candidate profile requests return the one atomically assigned ID", async () => {
  const originalGetProfile = candidateRepository.getProfile;
  const originalFindOneAndUpdate = User.findOneAndUpdate;
  const originalFindById = User.findById;
  let persistedStudentId;
  User.findOneAndUpdate = async (_filter, update) => {
    if (persistedStudentId) return null;
    persistedStudentId = update.$set.studentId;
    return { studentId: persistedStudentId };
  };
  User.findById = async () => ({ studentId: persistedStudentId });
  candidateRepository.getProfile = async (userId) => ({
    _id: `candidate-${userId}`,
    userId: {
      _id: userId,
      role: "student",
      async save() {
        return this;
      },
    },
  });

  try {
    const [first, second] = await Promise.all([
      candidateService.getCandidateProfile("507f1f77bcf86cd7994390ab"),
      candidateService.getCandidateProfile("507f1f77bcf86cd7994390ab"),
    ]);

    assert.match(persistedStudentId, /^HS[A-F0-9]{6}$/);
    assert.equal(first.studentId, persistedStudentId);
    assert.equal(second.studentId, persistedStudentId);
    assert.equal(first.userId.studentId, second.userId.studentId);
  } finally {
    candidateRepository.getProfile = originalGetProfile;
    User.findOneAndUpdate = originalFindOneAndUpdate;
    User.findById = originalFindById;
  }
});

test("candidate profile query selects student ID from the populated user", async () => {
  const originalFindOne = Candidate.findOne;
  let populateArguments;
  Candidate.findOne = (filter) => ({
    populate: (...args) => {
      populateArguments = { filter, args };
      return "profile-query";
    },
  });

  try {
    const result = candidateRepository.getProfile("mongo-user-id");

    assert.equal(result, "profile-query");
    assert.deepEqual(populateArguments, {
      filter: { userId: "mongo-user-id" },
      args: ["userId", "email isActive role isEmailVerified studentId"],
    });
  } finally {
    Candidate.findOne = originalFindOne;
  }
});

test("resume repository removes only the authenticated user's resume", async () => {
  const originalFindOneAndUpdate = Candidate.findOneAndUpdate;
  let args;
  Candidate.findOneAndUpdate = (...values) => {
    args = values;
    return {
      lean: async () => ({ _id: "candidate-id", userId: "user-1" }),
    };
  };

  try {
    const result = await candidateRepository.removeResume("user-1");

    assert.deepEqual(args, [
      { userId: "user-1" },
      { $unset: { resume: 1 } },
      { new: true, runValidators: true },
    ]);
    assert.equal(result.userId, "user-1");
  } finally {
    Candidate.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("resume deletion recalculates completion for the same candidate", async () => {
  const originals = {
    getProfile: candidateRepository.getProfile,
    removeResume: candidateRepository.removeResume,
    updateProfileStatus: candidateRepository.updateProfileStatus,
  };
  const calls = [];
  candidateRepository.getProfile = async (userId) => {
    calls.push(["getProfile", userId]);
    return { resume: { url: "https://example.com/resume.pdf" } };
  };
  candidateRepository.removeResume = async (userId) => {
    calls.push(["removeResume", userId]);
    return {
      userId,
      firstName: "Candidate",
      lastName: "Example",
      personal: {},
      academics: {},
      experience: {
        hasInternshipExperience: false,
        internshipExperiences: [],
        hasFullTimeExperience: false,
        fullTimeExperiences: [],
      },
      preferences: {},
      resume: undefined,
    };
  };
  candidateRepository.updateProfileStatus = async (...args) => {
    calls.push(["updateProfileStatus", ...args]);
    return { userId: args[0], profileCompletionPercentage: args[1], profileCompleted: args[2] };
  };

  try {
    const result = await candidateService.deleteCandidateResume("user-1");

    assert.deepEqual(calls, [
      ["getProfile", "user-1"],
      ["removeResume", "user-1"],
      ["updateProfileStatus", "user-1", 20, false],
    ]);
    assert.deepEqual(result, {
      userId: "user-1",
      profileCompletionPercentage: 20,
      profileCompleted: false,
    });
  } finally {
    Object.assign(candidateRepository, originals);
  }
});

test("resume deletion keeps the existing not-found behavior when no resume exists", async () => {
  const originalGetProfile = candidateRepository.getProfile;
  const originalRemoveResume = candidateRepository.removeResume;
  let removeResumeCalled = false;
  candidateRepository.getProfile = async () => ({ resume: null });
  candidateRepository.removeResume = async () => {
    removeResumeCalled = true;
  };

  try {
    await assert.rejects(
      () => candidateService.deleteCandidateResume("user-1"),
      (error) => error.statusCode === 404 && error.message === "No resume found",
    );
    assert.equal(removeResumeCalled, false);
  } finally {
    candidateRepository.getProfile = originalGetProfile;
    candidateRepository.removeResume = originalRemoveResume;
  }
});
