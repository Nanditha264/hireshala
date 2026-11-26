import { useState, useEffect } from "react";
import { getPublicProgramPricing } from "../services/programPricing.service";

let cachedPrograms = null;
let fetchPromise = null;
const listeners = new Set();

const notifyListeners = () => {
  listeners.forEach((listener) => listener(cachedPrograms));
};

export const fetchProgramPricingData = async (forceRefresh = false) => {
  if (cachedPrograms && !forceRefresh) {
    return cachedPrograms;
  }

  if (fetchPromise && !forceRefresh) {
    return fetchPromise;
  }

  fetchPromise = (async () => {
    try {
      const records = await getPublicProgramPricing();
      const programMap = {};

      if (Array.isArray(records)) {
        records.forEach((rec) => {
          if (rec?.key) {
            programMap[rec.key] = rec;
          }
        });
      }

      cachedPrograms = programMap;
      notifyListeners();
      return programMap;
    } catch (err) {
      console.error("Failed to load program pricing:", err);
      return cachedPrograms || {};
    } finally {
      fetchPromise = null;
    }
  })();

  return fetchPromise;
};

export default function useProgramPricing() {
  const [programs, setPrograms] = useState(() => cachedPrograms || {});
  const [loading, setLoading] = useState(!cachedPrograms);

  useEffect(() => {
    let isMounted = true;

    const handleUpdate = (updated) => {
      if (isMounted) {
        setPrograms(updated || {});
      }
    };

    listeners.add(handleUpdate);

    void fetchProgramPricingData().then((data) => {
      if (isMounted) {
        setPrograms(data || {});
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
      listeners.delete(handleUpdate);
    };
  }, []);

  const internshipProgram = programs["INTERNSHIP_PROGRAM"] || null;
  const corporateLaunchpad = programs["CAREER_LAUNCHPAD"] || null;
  const careerSupport = programs["CAREER_GUIDANCE"] || null;

  return {
    programs,
    internshipProgram,
    corporateLaunchpad,
    careerSupport,
    loading,
    refresh: () => fetchProgramPricingData(true),
  };
}
