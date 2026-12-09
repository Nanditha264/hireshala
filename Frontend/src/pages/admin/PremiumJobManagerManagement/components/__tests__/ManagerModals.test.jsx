import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddManagerModal from "../AddManagerModal";
import EditManagerModal from "../EditManagerModal";

describe("AddManagerModal - password checklist, expiry year guard & submission", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders nothing when closed", () => {
    const { container } = render(
      <AddManagerModal isOpen={false} onClose={vi.fn()} onAddManager={vi.fn()} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("displays password validation tick marks and updates them dynamically while typing", () => {
    render(<AddManagerModal isOpen onClose={vi.fn()} onAddManager={vi.fn()} />);

    expect(screen.getByText("At least 8 characters")).toBeInTheDocument();
    expect(screen.getByText("One uppercase letter")).toBeInTheDocument();
    expect(screen.getByText("One lowercase letter")).toBeInTheDocument();
    expect(screen.getByText("One number")).toBeInTheDocument();
    expect(screen.getByText("One special character")).toBeInTheDocument();

    expect(screen.getAllByText("○")).toHaveLength(5);

    const passwordInput = screen.getByLabelText(/Password \*/i, { selector: "#add-mgr-password" });
    fireEvent.change(passwordInput, { target: { value: "Abc" } });

    expect(screen.getByText("One uppercase letter").querySelector("span").textContent).toBe("✓");
    expect(screen.getByText("One lowercase letter").querySelector("span").textContent).toBe("✓");
    expect(screen.getByText("At least 8 characters").querySelector("span").textContent).toBe("○");

    fireEvent.change(passwordInput, { target: { value: "Abcd@1234" } });
    expect(screen.getAllByText("✓")).toHaveLength(5);
  });

  it("validates required fields, weak passwords, and mismatched confirm password", () => {
    const onAddManager = vi.fn();
    render(<AddManagerModal isOpen onClose={vi.fn()} onAddManager={onAddManager} />);

    // Missing required fields
    const form = screen.getByRole("button", { name: "Create Manager Account" }).closest("form");
    fireEvent.submit(form);
    expect(screen.getByText("Please fill out all required fields.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Vikram" } });
    fireEvent.change(screen.getByLabelText(/Email ID/i), { target: { value: "vikram@test.com" } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), { target: { value: "98-7654-321099" } });
    expect(screen.getByLabelText(/Mobile Number/i).value).toBe("9876543210");

    // Weak password
    fireEvent.change(screen.getByLabelText(/Password \*/i, { selector: "#add-mgr-password" }), {
      target: { value: "password123" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "password123" },
    });
    fireEvent.submit(form);
    expect(onAddManager).not.toHaveBeenCalled();
    expect(screen.getByText("Password must include at least one uppercase letter")).toBeInTheDocument();

    // Mismatched confirm password (clears previous error when typing)
    fireEvent.change(screen.getByLabelText(/Password \*/i, { selector: "#add-mgr-password" }), {
      target: { value: "Strong@123" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "Different@123" },
    });
    fireEvent.submit(form);
    expect(screen.getByText("Password and Confirm Password do not match.")).toBeInTheDocument();
  });

  it("enforces max 4-digit year on expiry date via typing and pasting", () => {
    render(<AddManagerModal isOpen onClose={vi.fn()} onAddManager={vi.fn()} />);

    const expiryInput = screen.getByLabelText(/Expiry Date/i);
    expect(expiryInput).toHaveAttribute("max", "9999-12-31");

    fireEvent.change(expiryInput, { target: { value: "20266-05-10" } });
    expect(expiryInput.value).toBe("2026-05-10");
    expect(screen.getByText(/Expiry date year cannot exceed 4 digits/i)).toBeInTheDocument();

    // Valid change clears error
    fireEvent.change(expiryInput, { target: { value: "2027-05-10" } });
    expect(screen.queryByText(/Expiry date year cannot exceed 4 digits/i)).not.toBeInTheDocument();

    fireEvent.paste(expiryInput, {
      clipboardData: { getData: () => "20266-05-10" },
    });
    expect(screen.getByText(/Expiry date year cannot exceed 4 digits/i)).toBeInTheDocument();

    // Valid paste is not blocked
    fireEvent.paste(expiryInput, {
      clipboardData: { getData: () => "2027-05-10" },
    });
  });

  it("submits valid manager data, handles API errors, and closes on cancel", async () => {
    const onClose = vi.fn();
    const onAddManager = vi
      .fn()
      .mockRejectedValueOnce({ response: { data: { message: "Email already exists" } } })
      .mockResolvedValueOnce({});

    render(<AddManagerModal isOpen onClose={onClose} onAddManager={onAddManager} />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Vikram Sharma" } });
    fireEvent.change(screen.getByLabelText(/Email ID/i), { target: { value: "vikram@test.com" } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText(/Status/i), { target: { value: "Inactive" } });
    fireEvent.change(screen.getByLabelText(/Password \*/i, { selector: "#add-mgr-password" }), {
      target: { value: "Strong@123" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "Strong@123" },
    });
    fireEvent.change(screen.getByLabelText(/Expiry Date/i), {
      target: { value: "2027-06-30" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Create Manager Account" }));

    await waitFor(() => {
      expect(screen.getByText("Email already exists")).toBeInTheDocument();
    });
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Create Manager Account" }));

    await waitFor(() => {
      expect(onAddManager).toHaveBeenLastCalledWith({
        fullName: "Vikram Sharma",
        name: "Vikram Sharma",
        email: "vikram@test.com",
        mobileNumber: "9876543210",
        mobile: "9876543210",
        status: "inactive",
        password: "Strong@123",
        confirmPassword: "Strong@123",
        expiryDate: "2027-06-30",
      });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

describe("EditManagerModal - expiry year guard & update flow", () => {
  it("renders nothing when closed or without a manager", () => {
    const { container, rerender } = render(
      <EditManagerModal isOpen={false} onClose={vi.fn()} onUpdateManager={vi.fn()} manager={null} />
    );
    expect(container).toBeEmptyDOMElement();

    rerender(
      <EditManagerModal isOpen onClose={vi.fn()} onUpdateManager={vi.fn()} manager={null} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("enforces max 4-digit year on expiry date via typing and pasting", () => {
    render(
      <EditManagerModal
        isOpen
        onClose={vi.fn()}
        onUpdateManager={vi.fn()}
        manager={{
          id: "m1",
          name: "Vikram",
          email: "vikram@test.com",
          mobile: "9876543210",
          status: "Active",
          expiryDateRaw: "2026-12-31",
        }}
      />
    );

    const expiryInput = screen.getByLabelText(/Expiry Date/i);
    expect(expiryInput).toHaveAttribute("max", "9999-12-31");

    fireEvent.change(expiryInput, { target: { value: "20266-01-15" } });
    expect(expiryInput.value).toBe("2026-01-15");
    expect(screen.getByText(/Expiry date year cannot exceed 4 digits/i)).toBeInTheDocument();

    fireEvent.change(expiryInput, { target: { value: "2027-01-15" } });
    expect(screen.queryByText(/Expiry date year cannot exceed 4 digits/i)).not.toBeInTheDocument();

    fireEvent.paste(expiryInput, {
      clipboardData: { getData: () => "20266-01-15" },
    });
    expect(screen.getByText(/Expiry date year cannot exceed 4 digits/i)).toBeInTheDocument();
  });

  it("handles No expiry, updates fields, handles errors, and closes on save/cancel", async () => {
    const onClose = vi.fn();
    const onUpdateManager = vi
      .fn()
      .mockRejectedValueOnce(new Error("Update failed"))
      .mockResolvedValueOnce({});

    const mgr = {
      id: "m2",
      fullName: "Anita Rao",
      email: "anita@test.com",
      mobileNumber: "9988776655",
      status: "Active",
      expiryDate: "No expiry",
    };

    const { rerender } = render(
      <EditManagerModal isOpen onClose={onClose} onUpdateManager={onUpdateManager} manager={mgr} />
    );

    expect(screen.getByLabelText(/Expiry Date/i).value).toBe("");

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Anita R" } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), { target: { value: "91234567890" } });
    expect(screen.getByLabelText(/Mobile Number/i).value).toBe("9123456789");
    fireEvent.change(screen.getByLabelText(/Status/i), { target: { value: "Inactive" } });

    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(screen.getByText("Update failed")).toBeInTheDocument();
    });
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));
    await waitFor(() => {
      expect(onUpdateManager).toHaveBeenLastCalledWith(
        expect.objectContaining({
          fullName: "Anita R",
          mobileNumber: "9123456789",
          status: "Inactive",
          expiryDate: null,
        })
      );
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalledTimes(2);

    rerender(
      <EditManagerModal isOpen={false} onClose={onClose} onUpdateManager={onUpdateManager} manager={mgr} />
    );
  });

  it("initializes from fallback expiryDate and surfaces response error message", async () => {
    const onUpdateManager = vi
      .fn()
      .mockRejectedValueOnce({ response: { data: { message: "Server validation error" } } });

    render(
      <EditManagerModal
        isOpen
        onClose={vi.fn()}
        onUpdateManager={onUpdateManager}
        manager={{
          id: "m3",
          name: "Ravi Kumar",
          email: "ravi@test.com",
          mobile: "9876500000",
          expiryDate: "2027-08-15",
        }}
      />
    );

    expect(screen.getByLabelText(/Expiry Date/i).value).toBe("2027-08-15");
    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(screen.getByText("Server validation error")).toBeInTheDocument();
    });
  });

  it("replaces 2006 with 2004, supports repeated replacements, delete-then-enter, and blocks incomplete badInput", async () => {
    const onUpdateManager = vi.fn().mockResolvedValue({});
    const onClose = vi.fn();

    render(
      <EditManagerModal
        isOpen
        onClose={onClose}
        onUpdateManager={onUpdateManager}
        manager={{
          id: "m4",
          name: "Meera Nair",
          email: "meera@test.com",
          mobile: "9876543211",
          status: "Active",
          expiryDateRaw: "2006-12-31",
        }}
      />
    );

    const expiryInput = screen.getByLabelText(/Expiry Date/i);
    expect(expiryInput.value).toBe("2006-12-31");

    // Replace 2006 with 2004
    fireEvent.change(expiryInput, { target: { value: "2004-12-31" } });
    expect(expiryInput.value).toBe("2004-12-31");

    // Replace again with 2028
    fireEvent.change(expiryInput, { target: { value: "2028-12-31" } });
    expect(expiryInput.value).toBe("2028-12-31");

    // Simulate deleting year (incomplete/cleared) then entering 2025-12-31
    fireEvent.change(expiryInput, { target: { value: "" } });
    expect(expiryInput.value).toBe("");
    fireEvent.change(expiryInput, { target: { value: "2025-12-31" } });
    expect(expiryInput.value).toBe("2025-12-31");

    // Incomplete date (validity.badInput = true) is blocked on submit
    Object.defineProperty(expiryInput, "validity", {
      configurable: true,
      get: () => ({ badInput: true }),
    });
    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));
    expect(screen.getByText("Please enter a complete valid expiry date (YYYY-MM-DD).")).toBeInTheDocument();
    expect(onUpdateManager).not.toHaveBeenCalled();

    // Valid date submits cleanly
    Object.defineProperty(expiryInput, "validity", {
      configurable: true,
      get: () => ({ badInput: false }),
    });
    fireEvent.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(onUpdateManager).toHaveBeenCalledWith(
        expect.objectContaining({
          expiryDate: "2025-12-31",
        })
      );
    });
  });
});
