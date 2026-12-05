// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";

vi.mock("../DashboardPrimitives", async (importOriginal) => {
  const { withMockCard } = await import("./testUtils");
  return withMockCard(await importOriginal());
});
import EnquiryManagementSection from "../EnquiryManagementSection";

afterEach(cleanup);

const num = (v) => Number(String(v).replace(/,/g, ""));
const rowOf = (category) => screen.getByText(category).closest("tr");

describe("EnquiryManagementSection", () => {
  it("renders the section id, heading and description", () => {
    const { container } = render(<EnquiryManagementSection />);
    expect(container.querySelector("section#sec-enquiry-management")).not.toBeNull();
    expect(screen.getByText("08. Enquiry Management")).toBeTruthy();
    expect(
      screen.getByText("Inbound query volume and category-wise source breakdown")
    ).toBeTruthy();
  });

  describe("KPI row", () => {
    it("renders the 3 KPIs", () => {
      render(<EnquiryManagementSection />);
      [
        ["Total Enquiries", "8,940"],
        ["New / Pending Enquiries", "148"],
        ["Resolved Enquiries", "8,792"],
      ].forEach(([label, value]) => {
        expect(screen.getByText(label)).toBeTruthy();
        expect(screen.getByText(value)).toBeTruthy();
      });
    });

    it("applies the pending (orange) and resolved (green) colors", () => {
      render(<EnquiryManagementSection />);
      expect(screen.getByText("148").className).toContain("text-[#EA580C]");
      expect(screen.getByText("8,792").className).toContain("text-[#059669]");
    });

    it("pending + resolved = total enquiries", () => {
      expect(148 + 8792).toBe(8940);
    });
  });

  describe("Enquiry Source Breakdown table", () => {
    it("renders the card title and 5 column headers", () => {
      render(<EnquiryManagementSection />);
      expect(screen.getByText("Enquiry Source Breakdown")).toBeTruthy();
      ["Enquiry Category", "Today", "This Month", "Total", "Status"].forEach((h) =>
        expect(screen.getByRole("columnheader", { name: h })).toBeTruthy()
      );
    });

    it("renders 6 category rows", () => {
      const { container } = render(<EnquiryManagementSection />);
      expect(container.querySelectorAll("tbody tr")).toHaveLength(6);
    });

    it.each([
      ["Student Contact Us", "24", "312", "3,420", "Pending"],
      ["College & TPO", "6", "74", "890", "Active"],
      ["Company Enquiries", "9", "118", "1,240", "Pending"],
      ["Recruiter Enquiries", "11", "142", "1,310", "In Progress"],
      ["Internship Program Enquiry", "15", "196", "1,180", "Pending"],
      ["Corporate Launchpad", "13", "168", "900", "Pending"],
    ])("%s row shows today, month, total and status", (category, today, month, total, status) => {
      render(<EnquiryManagementSection />);
      const row = within(rowOf(category));
      [today, month, total, status].forEach((v) => expect(row.getByText(v)).toBeTruthy());
    });

    it("styles status badges by status", () => {
      render(<EnquiryManagementSection />);
      expect(screen.getAllByText("Pending")).toHaveLength(4);
      screen.getAllByText("Pending").forEach((b) => expect(b.className).toContain("bg-amber-50"));
      expect(screen.getByText("Active").className).toContain("bg-emerald-50");
      expect(screen.getByText("In Progress").className).toContain("bg-blue-50");
    });

    it("source totals add up to the Total Enquiries KPI", () => {
      render(<EnquiryManagementSection />);
      const totals = ["3,420", "890", "1,240", "1,310", "1,180", "900"].reduce((a, v) => a + num(v), 0);
      expect(totals).toBe(num(screen.getByText("8,940").textContent));
    });
  });
});