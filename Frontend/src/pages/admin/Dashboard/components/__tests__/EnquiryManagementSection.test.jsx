import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import EnquiryManagementSection from "../EnquiryManagementSection";

vi.mock("../DashboardPrimitives", async () => {
  const actual = await vi.importActual("../DashboardPrimitives");
  const { withMockCard } = await import("./testUtils");
  return withMockCard(actual);
});

const enquiryPayload = {
  kpis: [
    { id: "total-enquiries", label: "Total Enquiries", value: "180" },
    { id: "new-pending-enquiries", label: "New / Pending Enquiries", value: "19" },
    { id: "resolved-enquiries", label: "Resolved Enquiries", value: "161" },
  ],
  sources: [
    { category: "Student Contact Us", today: "3", thisMonth: "18", total: "65", numericPending: 11, status: "Pending" },
    { category: "College & TPO", today: "2", thisMonth: "12", total: "40", numericPending: 0, status: "Active" },
    { category: "Company Enquiries", today: "1", thisMonth: "5", total: "15", pending: "7" },
    { category: "Recruiter Enquiries", today: "0", thisMonth: "2", total: "4" },
  ],
};

describe("EnquiryManagementSection", () => {
  it("renders empty-state table row cleanly when no enquiry data exists", () => {
    render(<EnquiryManagementSection />);
    expect(screen.getByText("07. Enquiry Management")).toBeTruthy();
    expect(screen.getByText("Pending Enquiries")).toBeTruthy();
    expect(screen.queryByText("Status")).toBeNull();
    expect(screen.getByText("No enquiry records found yet.")).toBeTruthy();
  });

  it("renders live Enquiry Management KPIs and pending enquiry counts instead of status", () => {
    render(<EnquiryManagementSection data={enquiryPayload} />);
    expect(screen.getByText("180")).toBeTruthy();

    const studentRow = screen.getByText("Student Contact Us").closest("tr");
    expect(within(studentRow).getByText("11").className).toContain("bg-amber-50");

    const collegeRow = screen.getByText("College & TPO").closest("tr");
    expect(within(collegeRow).getByText("0").className).toContain("bg-emerald-50");

    const companyRow = screen.getByText("Company Enquiries").closest("tr");
    expect(within(companyRow).getByText("7").className).toContain("bg-amber-50");

    const recruiterRow = screen.getByText("Recruiter Enquiries").closest("tr");
    expect(within(recruiterRow).getAllByText("0").some((el) => el.className.includes("bg-emerald-50"))).toBe(true);

    expect(screen.queryByText("Pending")).toBeNull();
    expect(screen.queryByText("Active")).toBeNull();
  });
});
