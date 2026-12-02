import { describe, it, expect, vi, beforeEach } from "vitest";

const api = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("../../../utils/privateApi", () => ({ default: api }));

import { getCareerSupportEnrollments } from "../career-support-enrollments";

describe("career support enrollments service", () => {
  beforeEach(() => {
    api.get.mockReset();
  });

  it("asks the admin endpoint for the enrollments, without an error pop-up", async () => {
    api.get.mockResolvedValue({ data: { data: { enrollments: [], stats: {} } } });

    const result = await getCareerSupportEnrollments();

    expect(api.get).toHaveBeenCalledWith("/admin/career-guidance/enrollment-records", { skipToast: true });
    expect(result.success).toBe(true);
    expect(result.data.data.enrollments).toEqual([]);
  });

  it("gives back a failed result, with the server's message, instead of throwing", async () => {
    api.get.mockRejectedValue({ response: { data: { message: "Forbidden" } }, message: "Request failed" });

    const result = await getCareerSupportEnrollments();

    expect(result.success).toBe(false);
    expect(result.message).toBe("Forbidden");
  });
});
