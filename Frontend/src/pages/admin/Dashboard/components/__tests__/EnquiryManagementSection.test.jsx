import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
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
    { category: "Student Contact Us", today: "3", thisMonth: "18", total: "65", status: "Pending" },
    { category: "College & TPO", today: "2", thisMonth: "12", total: "40", status: "Active" },
  ],
};

describe("EnquiryManagementSection", () => {
  it("renders empty-state table row cleanly when no enquiry data exists", () => {
    render(<EnquiryManagementSection />);
    expect(screen.getByText("08. Enquiry Management")).toBeTruthy();
    expect(screen.getByText("No enquiry records found yet.")).toBeTruthy();
  });

  it("renders live Section 08 KPIs and source breakdown status badges", () => {
    render(<EnquiryManagementSection data={enquiryPayload} />);
    expect(screen.getByText("180")).toBeTruthy();
    expect(screen.getByText("Student Contact Us")).toBeTruthy();
    expect(screen.getByText("Pending").className).toContain("bg-amber-50");
    expect(screen.getByText("Active").className).toContain("bg-emerald-50");
  });
});
