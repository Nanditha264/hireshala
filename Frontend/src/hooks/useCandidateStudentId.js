import { useEffect, useState } from "react";
import { getCandidateProfile } from "../services/candidate/candidateServices";

export function useCandidateStudentId() {
  const [studentId, setStudentId] = useState("");

  useEffect(() => {
    let isMounted = true;

    const reportProfileError = (error) => {
      if (isMounted) {
        console.error("Failed to fetch candidate profile for student ID:", error);
      }
    };

    void getCandidateProfile()
      .then((response) => {
        if (!isMounted) return;

        if (!response?.success) {
          reportProfileError(response?.message);
          return;
        }

        const candidate = response.data?.data || response.data || {};
        setStudentId(candidate.studentId || candidate.uniqueId || "");
      })
      .catch(reportProfileError);

    return () => {
      isMounted = false;
    };
  }, []);

  return studentId;
}

export default useCandidateStudentId;
