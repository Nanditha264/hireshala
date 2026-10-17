import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Submit College & TPO Enquiry
 * Endpoint: POST /college-enquiries
 *
 * @param {Object} enquiryData
 */
export async function submitCollegeEnquiry(enquiryData) {
  try {
    const payload = {
      collegeName: enquiryData.collegeName?.trim(),
      state: enquiryData.state?.trim(),
      city: enquiryData.city?.trim(),
      coursesOffered: Array.isArray(enquiryData.coursesOffered)
        ? enquiryData.coursesOffered
        : Array.isArray(enquiryData.courses)
        ? enquiryData.courses
        : [],
      otherCourse: enquiryData.otherCourse?.trim() || "",
      collegeEmail: enquiryData.collegeEmail?.trim().toLowerCase(),
      collegeContactNumber: String(enquiryData.collegeContactNumber || "").trim(),
      tpoName: enquiryData.tpoName?.trim(),
      tpoEmail: enquiryData.tpoEmail?.trim().toLowerCase(),
      tpoContactNumber: String(enquiryData.tpoContactNumber || "").trim(),
      coordinatorName: enquiryData.coordinatorName?.trim(),
      coordinatorEmail: enquiryData.coordinatorEmail?.trim().toLowerCase(),
      coordinatorContactNumber: String(enquiryData.coordinatorContactNumber || "").trim(),
      studentsReadyForPlacement: Number(
        enquiryData.studentsReadyForPlacement ?? enquiryData.studentsPlacementYear ?? 0
      ),
      studentsReadyForInternship: Number(
        enquiryData.studentsReadyForInternship ?? enquiryData.studentsInternship ?? 0
      ),
      requirements: Array.isArray(enquiryData.requirements)
        ? enquiryData.requirements
        : [],
      additionalRequirements: enquiryData.additionalRequirements?.trim() || "",
    };

    const response = await API.post("/college-enquiries", payload);
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
