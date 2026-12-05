import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useCandidateStudentId } from "../useCandidateStudentId";

const servicesMock = vi.hoisted(() => ({
  getCandidateProfile: vi.fn(),
}));

vi.mock("../../services/candidate/candidateServices", () => servicesMock);

describe("useCandidateStudentId", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { data: { studentId: "STUDENT-123" } },
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([
    ["nested studentId", { data: { data: { studentId: "STUDENT-123" } } }, "STUDENT-123"],
    ["flat uniqueId", { data: { uniqueId: "UNIQUE-123" } }, "UNIQUE-123"],
  ])("loads the ID from %s", async (_shape, response, expectedId) => {
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      ...response,
    });

    const { result } = renderHook(() => useCandidateStudentId());

    await waitFor(() => expect(result.current).toBe(expectedId));
  });

  it("returns an empty ID when the profile has no studentId", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({ success: true });

    const { result } = renderHook(() => useCandidateStudentId());

    await act(async () => {
      await Promise.resolve();
    });

    expect(servicesMock.getCandidateProfile).toHaveBeenCalled();
    expect(result.current).toBe("");
  });

  it.each([
    [
      "an unsuccessful profile response",
      () => {
        servicesMock.getCandidateProfile.mockResolvedValue({
          success: false,
          message: "Profile unavailable",
        });
        return "Profile unavailable";
      },
    ],
    [
      "a rejected profile request",
      () => {
        const error = new Error("Network failure");
        servicesMock.getCandidateProfile.mockRejectedValue(error);
        return error;
      },
    ],
  ])("handles %s", async (_failure, configureFailure) => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const expectedError = configureFailure();

    const { result } = renderHook(() => useCandidateStudentId());

    await waitFor(() =>
      expect(errorSpy).toHaveBeenCalledWith(
        "Failed to fetch candidate profile for student ID:",
        expectedError
      )
    );
    expect(result.current).toBe("");
  });

  it("ignores a profile result after unmount", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    let resolveProfile;
    servicesMock.getCandidateProfile.mockReturnValue(
      new Promise((resolve) => {
        resolveProfile = resolve;
      })
    );

    const { result, unmount } = renderHook(() => useCandidateStudentId());
    unmount();

    await act(async () => {
      resolveProfile({
        success: true,
        data: { data: { studentId: "LATE-STUDENT-ID" } },
      });
    });

    expect(result.current).toBe("");
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("ignores a profile rejection after unmount", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    let rejectProfile;
    servicesMock.getCandidateProfile.mockReturnValue(
      new Promise((_resolve, reject) => {
        rejectProfile = reject;
      })
    );

    const { result, unmount } = renderHook(() => useCandidateStudentId());
    unmount();

    await act(async () => {
      rejectProfile(new Error("Late network failure"));
    });

    expect(result.current).toBe("");
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
