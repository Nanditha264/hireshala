import { render, screen, fireEvent } from "@testing-library/react";
import { vi, test, expect } from "vitest";
import CollegeEnquiriesTable from "./CollegeEnquiriesTable";

const makeProps = (overrides = {}) => ({
  enquiries: [],
  search: "",
  onSearchChange: vi.fn(),
  statusFilter: "All",
  onStatusFilterChange: vi.fn(),
  requirementFilter: "All",
  onRequirementFilterChange: vi.fn(),
  stateFilter: "All",
  onStateFilterChange: vi.fn(),
  states: ["Delhi", "Karnataka"],
  onViewDetails: vi.fn(),
  onExportCSV: vi.fn(),
  ...overrides,
});

const makeRow = (id, status) => ({
  id,
  collegeName: `College ${id}`,
  tpoName: `TPO ${id}`,
  collegeEmail: `c${id}@mail.com`,
  tpoEmail: `t${id}@mail.com`,
  city: "Delhi",
  state: "Delhi",
  status,
  courses: ["B.Tech"],
  requirements: ["Internship"],
  createdAt: "2026-11-01T10:00:00Z",
});



test("shows plural record count", () => {
  render(<CollegeEnquiriesTable {...makeProps()} />);
  expect(screen.getByText("0 records")).toBeInTheDocument();
});

test("shows singular record count", () => {
  const props = makeProps({ enquiries: [makeRow(1, "New")] });
  render(<CollegeEnquiriesTable {...props} />);
  expect(screen.getByText("1 record")).toBeInTheDocument();
});

test("typing in search calls onSearchChange", () => {
  const props = makeProps();
  render(<CollegeEnquiriesTable {...props} />);
  fireEvent.change(screen.getByPlaceholderText(/search college/i), {
    target: { value: "akgec" },
  });
  expect(props.onSearchChange).toHaveBeenCalledWith("akgec");
});

test("changing status dropdown calls onStatusFilterChange", () => {
  const props = makeProps();
  render(<CollegeEnquiriesTable {...props} />);
  fireEvent.change(screen.getByDisplayValue("All statuses"), {
    target: { value: "Contacted" },
  });
  expect(props.onStatusFilterChange).toHaveBeenCalledWith("Contacted");
});

test("renders every status badge, including unknown status", () => {
  const rows = [
    makeRow(1, "New"),
    makeRow(2, "In Progress"),
    makeRow(3, "Contacted"),
    makeRow(4, "Archived"),
  ];
  render(<CollegeEnquiriesTable {...makeProps({ enquiries: rows })} />);
  expect(screen.getByText("Archived")).toBeInTheDocument();
});