import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useCandidateStudentId } from "../useCandidateStudentId";

const profileHookMock = vi.hoisted(() => ({
  useCandidateProfile: vi.fn(),
}));

vi.mock("../useCandidateProfile", () => profileHookMock);

describe("useCandidateStudentId", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the student ID resolved by the shared candidate profile hook", () => {
    profileHookMock.useCandidateProfile.mockReturnValue({
      profile: { studentId: "STUDENT-123" },
    });

    const { result } = renderHook(() => useCandidateStudentId());

    expect(result.current).toBe("STUDENT-123");
    expect(profileHookMock.useCandidateProfile).toHaveBeenCalledTimes(1);
  });
});
