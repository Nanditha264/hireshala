import { useCandidateProfile } from "./useCandidateProfile";

export function useCandidateStudentId() {
  const { profile } = useCandidateProfile();
  return profile.studentId;
}

export default useCandidateStudentId;
