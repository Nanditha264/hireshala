import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";

const studentIdHookMock = vi.hoisted(() => ({
  useCandidateStudentId: vi.fn(),
}));

vi.mock("../../../../hooks/useCandidateStudentId", () => studentIdHookMock);
vi.mock("../../../../utils/helper/tokenStorage", () => ({
  tokenStorage: {
    getCandidateFirstName: () => "Cached",
    getCandidateLastName: () => "User",
    getCandidateEmail: () => "cached@example.com",
    getUserEmail: () => "cached@example.com",
  },
}));
vi.mock("../../../../hooks/useLogout", () => ({
  useLogout: () => ({
    isLogoutModalOpen: false,
    openLogoutModal: vi.fn(),
    closeLogoutModal: vi.fn(),
    handleSignOut: vi.fn(),
  }),
}));
vi.mock("../../Dashboard/component/ContactSupport", () => ({ default: () => null }));
vi.mock("../../../../components/Common_ui/Logout/LogoutModal", () => ({
  default: () => null,
}));
vi.mock("../../../../components/Common_ui/Avatar/UserAvatar", () => ({
  default: () => <span>Avatar</span>,
}));

describe("onboarding header student ID", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    studentIdHookMock.useCandidateStudentId.mockReturnValue("BACKEND-STUDENT-ID");
  });

  it("shows the backend student ID instead of the cached ID", async () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button"));

    expect(await screen.findByText("ID: BACKEND-STUDENT-ID")).toBeInTheDocument();
    expect(screen.queryByText("ID: CACHED-ID")).not.toBeInTheDocument();
  });

});
