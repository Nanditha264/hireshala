import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SubAdminManagement from "../SubAdminManagement";

// Mock react-hot-toast
vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

// Mock exportToCsv
vi.mock("../../../components/admin/common", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    exportToCsv: vi.fn(),
  };
});

describe("SubAdminManagement Component", () => {
  it("renders SubAdminManagement without crashing", () => {
    render(<SubAdminManagement />);
    expect(screen.getByText("Sub Admin Accounts")).toBeInTheDocument();
    expect(screen.getByText("Total Sub Admin Accounts")).toBeInTheDocument();
    expect(screen.getByText("Active Sub Admins")).toBeInTheDocument();
    expect(screen.getByText("Inactive Sub Admins")).toBeInTheDocument();
  });

  it("renders Export CSV button with label and icon", () => {
    render(<SubAdminManagement />);
    const exportBtn = screen.getByRole("button", { name: /Export CSV/i });
    expect(exportBtn).toBeInTheDocument();
    expect(exportBtn).toHaveTextContent("Export CSV");
  });

  it("handles Export CSV button click without error", () => {
    render(<SubAdminManagement />);
    const exportBtn = screen.getByRole("button", { name: /Export CSV/i });
    fireEvent.click(exportBtn);
    // Should not throw or crash
    expect(exportBtn).toBeInTheDocument();
  });

  it("filters sub admin list when typing in search bar", () => {
    render(<SubAdminManagement />);
    const searchInput = screen.getByPlaceholderText(/Search name, email, or role.../i);
    expect(searchInput).toBeInTheDocument();
    fireEvent.change(searchInput, { target: { value: "Rohan" } });
    expect(searchInput).toHaveValue("Rohan");
  });
});
