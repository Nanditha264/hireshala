import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SelectionTrackerTable from "../SelectionTrackerTable";

const row = (type, status) => ({
  id: `${type}-${status}`,
  studentName: "Aarav Sharma",
  studentId: "HS000001",
  mobileNo: "9876543210",
  email: "aarav@example.com",
  selectionType: type,
  companyName: "Acme",
  recruiterName: "Priya Mehta",
  role: "Engineer",
  selectionDateDisplay: "28 Oct 2026",
  offeredCompensation: "₹18,000 / month",
  compensationType: "Monthly stipend",
  location: "Bhopal",
  workMode: "Hybrid",
  joiningStatus: status,
});

const rows = [
  row("Internship", "Selected"),
  row("Company Job Posting", "Joined"),
  row("Premium Opportunities", "Offer Received"),
  row("Other", "Not Joined / Declined"),
  row("Other", "Unknown"),
];

describe("SelectionTrackerTable", () => {
  it("shows a loading state and an empty state", () => {
    const { rerender } = render(<SelectionTrackerTable loading />);
    expect(screen.getByText("Loading selection records…")).toBeDefined();

    rerender(<SelectionTrackerTable selections={[]} />);
    expect(
      screen.getByText("No selection records found matching your filters.")
    ).toBeDefined();
  });

  it("renders all backend badge variants and server pagination controls", () => {
    const onViewDetails = vi.fn();
    const onPageChange = vi.fn();
    const onRowsPerPageChange = vi.fn();
    render(
      <SelectionTrackerTable
        selections={rows}
        onViewDetails={onViewDetails}
        currentPage={1}
        totalPages={3}
        totalItems={30}
        rowsPerPage={10}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    );

    expect(screen.getAllByText("Aarav Sharma").length).toBe(5);
    fireEvent.click(screen.getAllByRole("button", { name: "View" })[0]);
    expect(onViewDetails).toHaveBeenCalledWith(rows[0]);

    fireEvent.click(screen.getByRole("button", { name: "Page 2" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    fireEvent.change(screen.getByLabelText("Rows per page"), {
      target: { value: "25" },
    });
    expect(onRowsPerPageChange).toHaveBeenCalledWith(25);
  });
});
