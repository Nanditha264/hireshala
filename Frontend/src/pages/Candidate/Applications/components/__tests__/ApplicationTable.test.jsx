import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ApplicationTable from "../ApplicationTable";

const h = vi.hoisted(() => ({ navigate: vi.fn() }));

vi.mock("react-router-dom", () => ({ useNavigate: () => h.navigate }));
vi.mock("../../../../../features/internships/components/CompanyLogo", () => ({
  default: ({ company }) => <div>{company}</div>,
}));

const applications = [
  {
    _id: "app-1",
    jobTitle: "Frontend Engineer",
    companyName: "Acme",
    appliedDate: "13 Nov 2026",
    status: "SHORTLISTED",
    type: "job",
    employmentType: "Full-Time",
  },
  {
    _id: "app-2",
    jobTitle: "Web Intern",
    companyName: "Globex",
    appliedDate: "31 Oct 2026",
    status: "REJECTED",
    type: "internship",
    employmentType: "Internship",
  },
];

describe("ApplicationTable", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders a column for every field and one row per application", () => {
    render(<ApplicationTable applications={applications} />);

    expect(screen.getByText("Opportunities")).toBeDefined();
    expect(screen.getByText("Application Status")).toBeDefined();
    expect(screen.getByText("View Application")).toBeDefined();
    expect(screen.getByText("Frontend Engineer")).toBeDefined();
    expect(screen.getByText("Web Intern")).toBeDefined();
    expect(screen.getByText("Shortlisted")).toBeDefined();
    expect(screen.getByText("Rejected")).toBeDefined();
    expect(screen.getByText("Job")).toBeDefined();
    expect(screen.getByText("Internship")).toBeDefined();
    expect(screen.getByText("13 Nov 2026")).toBeDefined();
  });

  it("opens the application detail route", () => {
    render(<ApplicationTable applications={applications} />);
    fireEvent.click(screen.getAllByRole("button", { name: /view application/i })[0]);
    expect(h.navigate).toHaveBeenCalledWith("/student/applications/app-1");
  });

  it("handles an application without an id or logo", () => {
    render(
      <ApplicationTable
        applications={[{ companyName: "No ID Co", jobTitle: "Role", status: "APPLIED" }]}
      />
    );
    expect(screen.getByText("Applied")).toBeDefined();
    expect(screen.getByText("Recently")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: /view application/i }));
    expect(h.navigate).toHaveBeenCalledWith("/student/applications/undefined");
  });
});
