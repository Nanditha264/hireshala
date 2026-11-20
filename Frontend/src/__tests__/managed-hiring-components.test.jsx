import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

vi.mock("../services/admin/managed-hiring", () => ({
  getAllManagedHiringEnquiries: vi.fn(),
  getManagedHiringEnquiryById: vi.fn(),
  updateManagedHiringEnquiryStatus: vi.fn(),
}));

vi.mock("../components/admin/common", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    exportToCsv: vi.fn(),
  };
});

vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

import toast from "react-hot-toast";
import { exportToCsv } from "../components/admin/common";
import * as managedHiringService from "../services/admin/managed-hiring";
import CompanyEnquiries from "../pages/admin/ManagedHiringEnquiries/ManagedHiringEnquiries";
import CompanyEnquiriesFilter from "../pages/admin/ManagedHiringEnquiries/components/CompanyEnquiriesFilter";
import CompanyEnquiriesTable from "../pages/admin/ManagedHiringEnquiries/components/CompanyEnquiriesTable";
import CompanyDetailModal from "../pages/admin/ManagedHiringEnquiries/components/CompanyDetailModal";

const getAll = vi.mocked(managedHiringService.getAllManagedHiringEnquiries);
const getById = vi.mocked(managedHiringService.getManagedHiringEnquiryById);
const updateStatus = vi.mocked(
  managedHiringService.updateManagedHiringEnquiryStatus
);

const filters = {
  search: "",
  hiringType: "All types",
  country: "All countries",
  jobLocation: "All locations",
  experience: "All experience",
  timeline: "Any timeline",
  status: "All statuses",
  enquiryDate: "",
  minOpenings: "Any number",
};

const rawEnquiry = {
  _id: "enq-1",
  createdAt: "2026-11-20T10:00:00.000Z",
  status: "NEW",
  company: {
    name: "Acme Corp",
    contactPersonName: "Jane Doe",
    designation: "HR Lead",
    workEmail: "jane@acme.test",
    phone: "9876543210",
    website: "acme.test",
    address: "Bengaluru",
    country: "India",
  },
  hiring: {
    hiringType: ["FULL_TIME"],
    jobRole: "Engineer",
    numberOfOpenings: 5,
    jobLocation: ["REMOTE"],
    experienceRequired: "2-5_YEARS",
    salaryRange: "10-15 LPA",
    expectedTimeline: "WITHIN_30_DAYS",
    jobDetails: "Hiring engineers",
  },
};

const row = {
  id: "enq-1",
  sNo: 1,
  companyName: "Acme Corp",
  contactPerson: "Jane Doe",
  designation: "HR Lead",
  workEmail: "jane@acme.test",
  mobileNo: "9876543210",
  companyWebsite: "acme.test",
  country: "India",
  enquiryDate: "20-11-2026",
  hiringTypes: ["Full-time"],
  hiringType: "Full-time",
  candidateType: "Fresher",
  jobRole: "Engineer",
  openings: 5,
  jobLocation: "Remote",
  experienceRequired: "2–5 years",
  salaryRange: "10-15 LPA",
  timeline: "Within 30 days",
  status: "NEW",
};

describe("managed hiring filter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("associates labels with controls and reports changes", () => {
    const onChangeFilter = vi.fn();
    const onResetFilters = vi.fn();

    render(
      <CompanyEnquiriesFilter
        filters={filters}
        onChangeFilter={onChangeFilter}
        onResetFilters={onResetFilters}
      />
    );

    expect(screen.getByLabelText("Search enquiries")).toBeInTheDocument();
    expect(screen.getByLabelText("Hiring type")).toBeInTheDocument();
    expect(screen.getByLabelText("Country")).toBeInTheDocument();
    expect(screen.getByLabelText("Job location")).toBeInTheDocument();
    expect(screen.getByLabelText("Experience required")).toBeInTheDocument();
    expect(screen.getByLabelText("Hiring timeline")).toBeInTheDocument();
    expect(screen.getByLabelText("Enquiry date")).toBeInTheDocument();
    expect(screen.getByLabelText("Minimum openings")).toBeInTheDocument();
    expect(screen.getByLabelText("Enquiry status")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Search enquiries"), {
      target: { value: "acme" },
    });
    fireEvent.change(screen.getByLabelText("Hiring type"), {
      target: { value: "FULL_TIME" },
    });
    fireEvent.change(screen.getByLabelText("Enquiry status"), {
      target: { value: "CONTACTED" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Reset Filters/i }));

    expect(onChangeFilter).toHaveBeenCalledWith("search", "acme");
    expect(onChangeFilter).toHaveBeenCalledWith("hiringType", "FULL_TIME");
    expect(onChangeFilter).toHaveBeenCalledWith("status", "CONTACTED");
    expect(onResetFilters).toHaveBeenCalledTimes(1);
  });
});

describe("managed hiring table", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders rows and exposes row actions", () => {
    const onViewDetails = vi.fn();
    const onStatusChange = vi.fn();
    const onPageChange = vi.fn();

    render(
      <CompanyEnquiriesTable
        enquiries={[row]}
        totalCount={1}
        onViewDetails={onViewDetails}
        onStatusChange={onStatusChange}
        onExportCSV={vi.fn()}
        onPageChange={onPageChange}
        currentPage={1}
        totalPages={2}
      />
    );

    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.getAllByText("Full-time").length).toBeGreaterThan(0);
    expect(screen.getByText(/Showing 1–1 of 1 enquiries/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Update status for Acme Corp"), {
      target: { value: "CONTACTED" },
    });
    fireEvent.click(screen.getByRole("button", { name: "View" }));
    fireEvent.click(screen.getByLabelText("Next page"));

    expect(onStatusChange).toHaveBeenCalledWith("enq-1", "CONTACTED");
    expect(onViewDetails).toHaveBeenCalledWith(row);
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("renders loading, error, and empty states", () => {
    const onRetry = vi.fn();
    const props = {
      onViewDetails: vi.fn(),
      onStatusChange: vi.fn(),
      onExportCSV: vi.fn(),
      onPageChange: vi.fn(),
      onRetry,
    };

    const { rerender } = render(
      <CompanyEnquiriesTable {...props} isLoading emptyMessage="No data" />
    );
    expect(screen.getByText(/Loading managed hiring enquiries/i)).toBeInTheDocument();

    rerender(
      <CompanyEnquiriesTable {...props} error="Request failed" emptyMessage="No data" />
    );
    expect(screen.getByText("Request failed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(<CompanyEnquiriesTable {...props} emptyMessage="No data" />);
    expect(screen.getByText("No data")).toBeInTheDocument();
  });
});

describe("managed hiring detail modal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns null when closed and renders details when open", () => {
    const onClose = vi.fn();
    const onRetry = vi.fn();

    const { container, rerender } = render(
      <CompanyDetailModal isOpen={false} onClose={onClose} enquiry={row} />
    );
    expect(container).toBeEmptyDOMElement();

    rerender(
      <CompanyDetailModal
        isOpen
        onClose={onClose}
        enquiry={row}
        error="Details unavailable"
        onRetry={onRetry}
      />
    );

    expect(screen.getAllByText("Acme Corp").length).toBeGreaterThan(0);
    expect(screen.getByText("acme.test")).toBeInTheDocument();
    expect(screen.getByText("Details unavailable")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    fireEvent.click(screen.getByLabelText("Close enquiry details"));

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("managed hiring enquiries page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getAll.mockResolvedValue({
      success: true,
      data: { enquiries: [rawEnquiry], pagination: { totalRecords: 1 } },
    });
    getById.mockResolvedValue({ success: true, data: { data: rawEnquiry } });
    updateStatus.mockResolvedValue({
      success: true,
      data: { data: { ...rawEnquiry, status: "CONTACTED" } },
    });
  });

  it("loads data and supports status updates, details, and export", async () => {
    render(<CompanyEnquiries />);

    expect(await screen.findByText("Acme Corp")).toBeInTheDocument();
    expect(screen.getAllByText("Full-time").length).toBeGreaterThan(0);
    expect(screen.getByText(/Showing 1–1 of 1 enquiries/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Update status for Acme Corp"), {
      target: { value: "CONTACTED" },
    });
    await waitFor(() =>
      expect(updateStatus).toHaveBeenCalledWith("enq-1", "CONTACTED")
    );
    expect(toast.success).toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "View" }));
    await waitFor(() => expect(getById).toHaveBeenCalledWith("enq-1"));

    fireEvent.click(screen.getByRole("button", { name: /Export CSV/i }));
    await waitFor(() => expect(exportToCsv).toHaveBeenCalledTimes(1));

    fireEvent.change(screen.getByLabelText("Search enquiries"), {
      target: { value: "acme" },
    });
    await waitFor(() =>
      expect(getAll).toHaveBeenCalledWith(
        expect.objectContaining({ search: "acme" })
      )
    );
  });
});
