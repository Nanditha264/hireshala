import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";
import {
  submitCollegeEnquiry,
  createCollegeEnquiry,
  getAllCollegeEnquiries,
  updateCollegeEnquiry,
} from "./collegeEnquiry";

vi.mock("../../utils/api", () => ({
  default: { post: vi.fn(), get: vi.fn(), patch: vi.fn() },
}));

vi.mock("../../utils/helper/apiResponseMessage", () => ({
  default: {
    success: vi.fn((data) => ({ ok: true, data })),
    err: vi.fn((error) => ({ ok: false, error })),
  },
}));

const fullForm = {
  collegeName: "  ABC College ",
  state: " Delhi ",
  city: " New Delhi ",
  coursesOffered: ["BCA", "Other", "MBA"],
  otherCourse: " Design ",
  collegeEmail: " INFO@ABC.EDU ",
  collegeContactNumber: 9876543210,
  tpoName: " Ravi ",
  tpoEmail: " TPO@ABC.EDU ",
  tpoContactNumber: "9999999999",
  coordinatorName: " Sam ",
  coordinatorEmail: " SAM@ABC.EDU ",
  coordinatorContactNumber: "8888888888",
  studentsReadyForPlacement: "120",
  studentsReadyForInternship: "80",
  requirements: ["Java"],
  additionalRequirements: " Need it soon ",
};

const expectedPayload = {
  collegeName: "ABC College",
  state: "Delhi",
  city: "New Delhi",
  coursesOffered: ["BCA", "MBA", "Design"],
  collegeEmail: "info@abc.edu",
  collegeContactNumber: "9876543210",
  tpoName: "Ravi",
  tpoEmail: "tpo@abc.edu",
  tpoContactNumber: "9999999999",
  coordinatorName: "Sam",
  coordinatorEmail: "sam@abc.edu",
  coordinatorContactNumber: "8888888888",
  studentsReadyForPlacement: 120,
  studentsReadyForInternship: 80,
  requirements: ["Java"],
  additionalRequirements: "Need it soon",
};

describe("collegeEnquiry service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    API.post.mockResolvedValue({ data: {} });
    API.get.mockResolvedValue({ data: [] });
    API.patch.mockResolvedValue({ data: {} });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("createCollegeEnquiry", () => {
    it("posts a cleaned payload and returns response data", async () => {
      API.post.mockResolvedValue({ data: { id: 1 } });

      const result = await createCollegeEnquiry(fullForm);

      expect(API.post).toHaveBeenCalledWith("/college-enquiries", expectedPayload);
      expect(result).toEqual({ id: 1 });
    });

    it("uses fallback field names", async () => {
      await createCollegeEnquiry({
        courses: ["BCA"],
        collegeContact: " 111 ",
        tpoContact: 222,
        coordinatorContact: "333",
        placementStrength: "5",
        internshipStrength: "7",
      });

      const payload = API.post.mock.calls[0][1];
      expect(payload.coursesOffered).toEqual(["BCA"]);
      expect(payload.collegeContactNumber).toBe("111");
      expect(payload.tpoContactNumber).toBe("222");
      expect(payload.coordinatorContactNumber).toBe("333");
      expect(payload.studentsReadyForPlacement).toBe(5);
      expect(payload.studentsReadyForInternship).toBe(7);
    });

    // it("applies defaults for an empty form", async () => {
    //   await createCollegeEnquiry({});

    //   const payload = API.post.mock.calls[0][1];
    //   expect(payload.coursesOffered).toEqual([]);
    //   expect(payload.collegeContactNumber).toBe("");
    //   expect(payload.tpoContactNumber).toBe("");
    //   expect(payload.coordinatorContactNumber).toBe("");
    //   expect(payload.studentsReadyForPlacement).toBe(0);
    //   expect(payload.studentsReadyForInternship).toBe(0);
    //   expect(payload.requirements).toEqual([]);
    //   expect(payload).not.toHaveProperty("additionalRequirements");
    // });

    it("throws and does not post when the student counts are missing", async () => {
  await expect(createCollegeEnquiry({})).rejects.toThrow("Student count");
  expect(API.post).not.toHaveBeenCalled();
});

it("rejects a student count of 0", async () => {
  await expect(
    createCollegeEnquiry({ ...fullForm, studentsReadyForPlacement: 0 })
  ).rejects.toThrow("Student count");
});

it("rejects a decimal student count", async () => {
  await expect(
    createCollegeEnquiry({ ...fullForm, studentsReadyForInternship: "2.5" })
  ).rejects.toThrow("Student count");
});

    it("adds the other course when no courses are selected", async () => {
      await createCollegeEnquiry({ ...fullForm,
        coursesOffered: undefined,
        otherCourse: " Law ",
       });

      expect(API.post.mock.calls[0][1].coursesOffered).toEqual(["Law"]);
    });

    it("throws when the request fails", async () => {
      API.post.mockRejectedValue(new Error("fail"));

      await expect(createCollegeEnquiry(fullForm)).rejects.toThrow("fail");
    });
  });

  describe("submitCollegeEnquiry", () => {
    it("returns a success message on success", async () => {
      API.post.mockResolvedValue({ data: { id: 2 } });

      const result = await submitCollegeEnquiry(fullForm);

      expect(API.post).toHaveBeenCalledWith("/college-enquiries", expectedPayload);
      expect(ApiResponseMessage.success).toHaveBeenCalledWith({ id: 2 });
      expect(result).toEqual({ ok: true, data: { id: 2 } });
    });

    it("returns an error message instead of throwing", async () => {
      const error = new Error("network");
      API.post.mockRejectedValue(error);

      const result = await submitCollegeEnquiry(fullForm);

      expect(ApiResponseMessage.err).toHaveBeenCalledWith(error);
      expect(result).toEqual({ ok: false, error });
    });
  });

  describe("getAllCollegeEnquiries", () => {
    it("returns the list from the API", async () => {
      API.get.mockResolvedValue({ data: [{ id: 1 }] });

      const result = await getAllCollegeEnquiries();

      expect(API.get).toHaveBeenCalledWith("/college-enquiries");
      expect(result).toEqual([{ id: 1 }]);
    });

    it("logs and rethrows on failure", async () => {
      const spy = vi.spyOn(console, "error").mockImplementation(() => {});
      API.get.mockRejectedValue(new Error("boom"));

      await expect(getAllCollegeEnquiries()).rejects.toThrow("boom");
      expect(spy).toHaveBeenCalled();
    });
  });

  describe("updateCollegeEnquiry", () => {
    it("patches the enquiry by id", async () => {
      API.patch.mockResolvedValue({ data: { id: 5, status: "done" } });

      const result = await updateCollegeEnquiry(5, { status: "done" });

      expect(API.patch).toHaveBeenCalledWith("/college-enquiries/5", {
        status: "done",
      });
      expect(result).toEqual({ id: 5, status: "done" });
    });

    it("logs and rethrows on failure", async () => {
      const spy = vi.spyOn(console, "error").mockImplementation(() => {});
      API.patch.mockRejectedValue(new Error("nope"));

      await expect(updateCollegeEnquiry(5, {})).rejects.toThrow("nope");
      expect(spy).toHaveBeenCalled();
    });
  });
});
