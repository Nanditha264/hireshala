import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * 1. Get stats for recruiter candidate screen
 * Endpoint: GET /api/v1/applications/recruiter/stats
 */
export async function getRecruiterApplicationStats() {
  try {
    const response = await PrivateApi.get("/applications/recruiter/stats");
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * 2. Get paginated and filtered applications list ss
 * Endpoint: GET /api/v1/applications/recruiter/applicationss
 * @param {Object} params - { page, limit, search, status, job }
 */
export async function getRecruiterApplications(params = {}) {
  try {
    // Clean empty params so query string stays tidy (?page=1&limit=10)
    const queryParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== "" && v !== "All")
    );

    const response = await PrivateApi.get("/applications/recruiter/applications", {
      params: queryParams,
    });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * 3. Get specific candidate profile by ID
 * Endpoint: GET /api/v1/applications/candidate/profile/{id}
 * @param {string} id - Candidate or Application ID
 */
export async function getCandidateApplicationProfile(id) {
  try {
    const response = await PrivateApi.get(`/applications/candidate/profile/${id}`);
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * 4. Schedule an interview
 * Endpoint: POST /api/v1/interviews
 * @param {Object} interviewData - { candidateId, applicationId, date, time, interviewType, meetingLink, notes }
 */
export async function scheduleCandidateInterview(interviewData) {
  try {
    const response = await PrivateApi.post("/interviews", interviewData);
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * 5. Update application status
 * Endpoint: PATCH /api/v1/applications/recruiter/applications/{id}/status
 * @param {string} applicationId - Application ID
 * @param {string} status - New application status
 */
export async function updateRecruiterApplicationStatus(applicationId, status) {
  try {
    const response = await PrivateApi.patch(
      `/applications/recruiter/applications/${applicationId}/status`,
      { status }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
