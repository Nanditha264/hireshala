import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import InternshipEnquiryModal from "../InternshipEnquiryModal";
import { submitNeedHelp } from "../../../../../../services/candidate/candidate-needhelp";
import toast from "react-hot-toast";

vi.mock("../../../../../../services/candidate/candidate-needhelp", () => ({
  submitNeedHelp: vi.fn(),
}));

vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock("../../../../../../components/Common_ui/Select/Select", () => ({
  default: ({ label, value, onChange, options = [], error, placeholder }) => (
    <div>
      <label htmlFor="mock-profile-select">{label}</label>
      <select
        id="mock-profile-select"
        aria-label={label}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{placeholder || "Select option"}</option>
        {options.map((opt) => {
          const val = typeof opt === "string" ? opt : opt.value;
          const text = typeof opt === "string" ? opt : opt.label;
          return (
            <option key={val} value={val}>
              {text}
            </option>
          );
        })}
      </select>
      {error && <span data-testid="select-error">{error}</span>}
    </div>
  ),
}));

describe("InternshipEnquiryModal Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(
      <InternshipEnquiryModal isOpen={false} onClose={vi.fn()} />
    );
    expect(container.firstChild).toBeNull();
  });

  describe("Local storage pre-filling", () => {
    it("pre-fills fullName and email from localStorage user object (name format)", () => {
      localStorage.setItem(
        "user",
        JSON.stringify({ name: "Rahul Sharma", email: "rahul@example.com" })
      );

      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      expect(screen.getByPlaceholderText("Enter your full name")).toHaveValue(
        "Rahul Sharma"
      );
      expect(screen.getByPlaceholderText("you@example.com")).toHaveValue(
        "rahul@example.com"
      );
    });

    it("pre-fills fullName from firstName and lastName when user.name is absent", () => {
      localStorage.setItem(
        "user",
        JSON.stringify({ firstName: "Priya", lastName: "Verma", email: "priya@example.com" })
      );

      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      expect(screen.getByPlaceholderText("Enter your full name")).toHaveValue(
        "Priya Verma"
      );
    });

    it("pre-fills from candidate-signup-info when user object has no email", () => {
      localStorage.setItem(
        "candidate-signup-info",
        JSON.stringify({ firstName: "Amit", lastName: "Kumar", email: "amit@example.com" })
      );

      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      expect(screen.getByPlaceholderText("Enter your full name")).toHaveValue(
        "Amit Kumar"
      );
      expect(screen.getByPlaceholderText("you@example.com")).toHaveValue(
        "amit@example.com"
      );
    });

    it("pre-fills from candidate-firstName and candidate-lastName when others are absent", () => {
      localStorage.setItem("candidate-firstName", "Sunil");
      localStorage.setItem("candidate-lastName", "Rao");

      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      expect(screen.getByPlaceholderText("Enter your full name")).toHaveValue(
        "Sunil Rao"
      );
    });

    it("handles corrupted localStorage JSON gracefully", () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      localStorage.setItem("user", "{corrupted json");

      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      expect(screen.getByPlaceholderText("Enter your full name")).toHaveValue("");
      expect(consoleErrorSpy).toHaveBeenCalled();
      consoleErrorSpy.mockRestore();
    });
  });

  describe("Validation", () => {
    it("validates required fields on empty submit and clears error on change", async () => {
      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      expect(screen.getByText("Full name is required")).toBeInTheDocument();
      expect(screen.getByText("Email address is required")).toBeInTheDocument();
      expect(screen.getByText("Phone number is required")).toBeInTheDocument();
      expect(screen.getByText("Please select your preferred profile")).toBeInTheDocument();

      // Clear full name error on input
      fireEvent.change(screen.getByPlaceholderText("Enter your full name"), {
        target: { name: "fullName", value: "Aarav" },
      });
      expect(screen.queryByText("Full name is required")).not.toBeInTheDocument();

      // Clear profile error on select change
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: "Web Development" },
      });
      expect(
        screen.queryByText("Please select your preferred profile")
      ).not.toBeInTheDocument();
    });

    it("validates invalid email format", () => {
      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
        target: { value: "invalid-email" },
      });

      const submitButton = screen.getByRole("button", { name: /Submit Enquiry/i });
      fireEvent.submit(submitButton.closest("form"));

      expect(screen.getByText("Please enter a valid email address")).toBeInTheDocument();
    });

    it("validates invalid Indian mobile phone numbers", () => {
      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      // Less than 10 digits
      fireEvent.change(screen.getByPlaceholderText("Your contact number"), {
        target: { name: "phoneNumber", value: "98765" },
      });
      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));
      expect(
        screen.getByText("Please enter a valid 10-digit Indian mobile number")
      ).toBeInTheDocument();

      // 10 digits but starts with 1-5 (invalid Indian mobile)
      fireEvent.change(screen.getByPlaceholderText("Your contact number"), {
        target: { name: "phoneNumber", value: "1234567890" },
      });
      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));
      expect(
        screen.getByText("Please enter a valid 10-digit Indian mobile number")
      ).toBeInTheDocument();
    });

    it("validates invalid WhatsApp number when provided", () => {
      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      fireEvent.change(screen.getByPlaceholderText("Your WhatsApp number"), {
        target: { name: "whatsappNumber", value: "5555555555" },
      });
      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      expect(
        screen.getByText("Please enter a valid 10-digit Indian mobile number")
      ).toBeInTheDocument();
    });
  });

  describe("Submission flows", () => {
    it("submits successfully with custom message and custom WhatsApp number", async () => {
      const onClose = vi.fn();
      submitNeedHelp.mockResolvedValueOnce({ success: true });

      render(<InternshipEnquiryModal isOpen={true} onClose={onClose} />);

      fireEvent.change(screen.getByPlaceholderText("Enter your full name"), {
        target: { name: "fullName", value: "  Kunal Patel  " },
      });
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
        target: { name: "email", value: "  Kunal@Example.COM  " },
      });
      fireEvent.change(screen.getByPlaceholderText("Your contact number"), {
        target: { name: "phoneNumber", value: "+91 98765-43210" },
      });
      fireEvent.change(screen.getByPlaceholderText("Your WhatsApp number"), {
        target: { name: "whatsappNumber", value: "+91 88765-43210" },
      });
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: "Web Development" },
      });
      fireEvent.change(
        screen.getByPlaceholderText("Tell us about your requirements or questions..."),
        {
          target: { name: "message", value: "I want to apply for full stack." },
        }
      );

      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      await waitFor(() => {
        expect(submitNeedHelp).toHaveBeenCalledWith({
          fullName: "Kunal Patel",
          email: "kunal@example.com",
          whatsappNumber: "8876543210",
          program: "PREMIUM_INTERNSHIP",
          supportSubject: "Web Development",
          subject: "Web Development",
          querySummary: "Enquiry for Web Development",
          summary: "Enquiry for Web Development",
          messageDescription: "I want to apply for full stack.",
          message: "I want to apply for full stack.",
        });
      });

      expect(toast.success).toHaveBeenCalledWith(
        "Your enquiry has been submitted! Our team will contact you shortly."
      );
      expect(onClose).toHaveBeenCalled();
    });

    it("submits with default description and fallback WhatsApp number when message < 5 chars and whatsapp is blank", async () => {
      const onClose = vi.fn();
      submitNeedHelp.mockResolvedValueOnce({ success: true });

      render(<InternshipEnquiryModal isOpen={true} onClose={onClose} />);

      fireEvent.change(screen.getByPlaceholderText("Enter your full name"), {
        target: { name: "fullName", value: "Sneha Roy" },
      });
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
        target: { name: "email", value: "sneha@example.com" },
      });
      fireEvent.change(screen.getByPlaceholderText("Your contact number"), {
        target: { name: "phoneNumber", value: "9876543210" },
      });
      fireEvent.change(screen.getByPlaceholderText("Your WhatsApp number"), {
        target: { name: "whatsappNumber", value: "" },
      });
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: "Data Analytics" },
      });
      fireEvent.change(
        screen.getByPlaceholderText("Tell us about your requirements or questions..."),
        {
          target: { name: "message", value: "Hi" }, // < 5 chars
        }
      );

      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      await waitFor(() => {
        expect(submitNeedHelp).toHaveBeenCalledWith({
          fullName: "Sneha Roy",
          email: "sneha@example.com",
          whatsappNumber: "9876543210", // falls back to cleanPhone
          program: "PREMIUM_INTERNSHIP",
          supportSubject: "Data Analytics",
          subject: "Data Analytics",
          querySummary: "Enquiry for Data Analytics",
          summary: "Enquiry for Data Analytics",
          messageDescription: "I would like to enquire about the Data Analytics Internship Program.",
          message: "I would like to enquire about the Data Analytics Internship Program.",
        });
      });
    });

    it("handles backend error response with message and fallback message", async () => {
      submitNeedHelp.mockResolvedValueOnce({
        success: false,
        message: "You already have an active enquiry.",
      });

      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      fireEvent.change(screen.getByPlaceholderText("Enter your full name"), {
        target: { name: "fullName", value: "Dev" },
      });
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
        target: { name: "email", value: "dev@example.com" },
      });
      fireEvent.change(screen.getByPlaceholderText("Your contact number"), {
        target: { name: "phoneNumber", value: "9876543210" },
      });
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: "Finance / Accounting" },
      });

      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith(
          "You already have an active enquiry."
        );
      });

      // When message is absent in error response
      submitNeedHelp.mockResolvedValueOnce({ success: false });
      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith(
          "Failed to submit enquiry. Please try again."
        );
      });
    });

    it("handles network rejection gracefully", async () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      submitNeedHelp.mockRejectedValueOnce(new Error("Network connection dropped"));

      render(<InternshipEnquiryModal isOpen={true} onClose={vi.fn()} />);

      fireEvent.change(screen.getByPlaceholderText("Enter your full name"), {
        target: { name: "fullName", value: "Dev" },
      });
      fireEvent.change(screen.getByPlaceholderText("you@example.com"), {
        target: { name: "email", value: "dev@example.com" },
      });
      fireEvent.change(screen.getByPlaceholderText("Your contact number"), {
        target: { name: "phoneNumber", value: "9876543210" },
      });
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: "Finance / Accounting" },
      });

      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith(
          "An error occurred. Please try again."
        );
      });
      expect(consoleErrorSpy).toHaveBeenCalled();
      consoleErrorSpy.mockRestore();
    });
  });

  describe("Modal dismissal", () => {
    it("calls onClose when Cancel button or close X icon is clicked", () => {
      const onClose = vi.fn();
      render(<InternshipEnquiryModal isOpen={true} onClose={onClose} />);

      // Cancel button
      fireEvent.click(screen.getByRole("button", { name: /Cancel/i }));
      expect(onClose).toHaveBeenCalledTimes(1);

      // Close icon button
      const closeButtons = screen.getAllByRole("button");
      const iconButton = closeButtons.find((btn) => btn.querySelector("svg"));
      if (iconButton) {
        fireEvent.click(iconButton);
        expect(onClose).toHaveBeenCalledTimes(2);
      }
    });
  });
});
