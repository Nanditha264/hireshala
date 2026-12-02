import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import ApplicationList from "./ApplicationList";

vi.mock("react-router-dom", () => ({
  useNavigate: () => vi.fn(),
}));

vi.mock("./ApplicationTable", () => ({
  default: ({ applications }) => <div>{applications.length} applications</div>,
}));

vi.mock("../../../../components/Common_ui/Loader/Loader", () => ({
  default: ({ text }) => <div>{text}</div>,
}));

describe("ApplicationList", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows a loader instead of the empty state while loading", () => {
    render(<ApplicationList applications={[]} isLoading />);
    expect(screen.getByText("Loading applications...")).toBeDefined();
    expect(screen.queryByText("No Applications Yet")).toBeNull();
  });

  it("shows an error instead of the empty state when loading fails", () => {
    render(<ApplicationList applications={[]} error="Network down" />);
    expect(screen.getByRole("alert")).toBeDefined();
    expect(screen.getByText("Network down")).toBeDefined();
    expect(screen.queryByText("No Applications Yet")).toBeNull();
  });

  it("shows the empty state only after loading completes successfully", () => {
    render(<ApplicationList applications={[]} isLoading={false} error={null} />);
    expect(screen.getByText("No Applications Yet")).toBeDefined();
  });
});
