import ApiResponseMessage from "../../utils/helper/apiResponseMessage";
import PrivateApi from "../../utils/privateApi";

async function recruiterProfileInfo(data) {
  try {
    const response = await PrivateApi.patch("/recruiter/profile", data);
    return ApiResponseMessage.success(response.data);
  } catch (error_) {
    return ApiResponseMessage.err(error_);
  }
}

async function companyInfo(data) {
  try {
    const response = await PrivateApi.post("/companies", data);
    return ApiResponseMessage.success(response.data);
  } catch (error_) {
    return ApiResponseMessage.err(error_);
  }
}

async function recruiterProfile() {
  try {
    const response = await PrivateApi.get("/recruiter/profile");
    return ApiResponseMessage.success(response.data);
  } catch (error_) {
    return ApiResponseMessage.err(error_);
  }
}

async function getCompanyDetails() {
  try {
    const response = await PrivateApi.get("/companies");
    return ApiResponseMessage.success(response.data);
  } catch (error_) {
    return ApiResponseMessage.err(error_);
  }
}

async function getMyCompany() {
  try {
    // Just get the companies list - use only what's available
    const response = await PrivateApi.get("/companies");
    return ApiResponseMessage.success(response.data);
  } catch (error_) {
    return ApiResponseMessage.err(error_);
  }
}

async function getCompanyById(id) {
  try {
    const response = await PrivateApi.get(`/companies/${id}`);
    return ApiResponseMessage.success(response.data);
  } catch (error_) {
    return ApiResponseMessage.err(error_);
  }
}

//logo-uploader
async function companyLogoUpload(id, logoFile) {
  try {
    const formData = new FormData();
    formData.append("logo", logoFile);
    const response = await PrivateApi.post(`/companies/${id}/logo`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return ApiResponseMessage.success(response.data);
  } catch (error_) {
    return ApiResponseMessage.err(error_);
  }
}

export {
  recruiterProfileInfo,
  companyInfo,
  recruiterProfile,
  recruiterProfile as getRecruiterProfile,
  getCompanyDetails,
  getMyCompany,
  getCompanyById,
  companyLogoUpload,
};
