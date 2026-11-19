
import "@testing-library/jest-dom/vitest";

import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
} from "vitest";

import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";

import { MemoryRouter } from "react-router-dom";

import AssuranceBanner from "../pages/Candidate/Premium/PremiumInternshipProgram/components/AssuranceBanner";
import EnrollmentBar from "../pages/Candidate/Premium/PremiumInternshipProgram/components/EnrollmentBar";
import HeroBanner from "../pages/Candidate/Premium/PremiumInternshipProgram/components/HeroBanner";
import HowItWorks from "../pages/Candidate/Premium/PremiumInternshipProgram/components/HowItWorks";
import InternshipEnrollmentDashboard from "../pages/Candidate/Premium/PremiumInternshipProgram/InternshipEnrollmentDashboard";

const data = {
  name: "Premium Internship",
  price: 10000,
  selectionTimeline: 45,
  isActive: true,
  description: "Industry experience",
};

const paymentProgram = {
  name: "Premium Internship",
  price: 10000,
};

// --------------------------------------------------
// Mocks
// --------------------------------------------------

vi.mock("../utils/helper/loadRazorpay", () => ({
  loadRazorpay: vi.fn(),
}));

vi.mock("../services/student/internshipProgramPayment.service", () => ({
  createInternshipProgramPaymentOrder: vi.fn(),
  verifyInternshipProgramPayment: vi.fn(),
}));

vi.mock("react-hot-toast", () => ({
  default: Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  }),
}));

import { loadRazorpay } from "../utils/helper/loadRazorpay";

import {
  createInternshipProgramPaymentOrder,
  verifyInternshipProgramPayment,
} from "../services/student/internshipProgramPayment.service";

import toast from "react-hot-toast";

import EnrollmentModal from "../pages/Candidate/Premium/PremiumInternshipProgram/components/EnrollmentModal";

// Every EnrollmentModal test must have Router context.
const renderEnrollmentModal = (props) => {
  return render(
    <MemoryRouter>
      <EnrollmentModal {...props} />
    </MemoryRouter>
  );
};

// --------------------------------------------------
// Presentational components
// --------------------------------------------------

describe("Internship presentational components", () => {
  it("renders AssuranceBanner with custom and fallback timeline", () => {
    const { rerender } = render(
      <AssuranceBanner programData={data} />
    );

    expect(
      screen.getByRole("heading", {
        name: /Your 45-Day Internship Assurance/i,
      })
    ).toBeInTheDocument();

    rerender(<AssuranceBanner />);

    expect(
      screen.getByRole("heading", {
        name: /Your 30-Day Internship Assurance/i,
      })
    ).toBeInTheDocument();
  });

  it("renders HowItWorks with custom and fallback pricing", () => {
    const { rerender } = render(
      <HowItWorks programData={data} />
    );

    expect(
      screen.getByText(/₹10,000 program service charge/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Selection Within 45 Days/i)
    ).toBeInTheDocument();

    rerender(<HowItWorks />);

    expect(
      screen.getByText(/Selection Within 30 Days/i)
    ).toBeInTheDocument();
  });

  it("renders EnrollmentBar available and unavailable states", () => {
    const onEnroll = vi.fn();

    const { rerender } = render(
      <EnrollmentBar
        onEnroll={onEnroll}
        programData={data}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /complete enrollment/i,
      })
    );

    expect(onEnroll).toHaveBeenCalled();

    rerender(
      <EnrollmentBar
        onEnroll={onEnroll}
        programData={{ ...data, isActive: false }}
      />
    );

    expect(
      screen.getByRole("button", {
        name: /view enrollment notice/i,
      })
    ).toBeInTheDocument();
  });

  it("renders HeroBanner actions and availability labels", () => {
    const onEnroll = vi.fn();
    const onHowItWorks = vi.fn();

    const { rerender } = render(
      <HeroBanner
        onEnroll={onEnroll}
        onHowItWorks={onHowItWorks}
        programData={data}
      />
    );

    expect(
      screen.getByText("ENROLLMENT OPEN")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getAllByRole("button", {
        name: /enroll now/i,
      })[0]
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /how it works/i,
      })
    );

    expect(onEnroll).toHaveBeenCalled();
    expect(onHowItWorks).toHaveBeenCalled();

    rerender(
      <HeroBanner
        onEnroll={onEnroll}
        onHowItWorks={onHowItWorks}
        programData={{ ...data, isActive: false }}
      />
    );

    expect(
      screen.getByText("BATCH FULL")
    ).toBeInTheDocument();

    expect(
      screen.getAllByText("View Enrollment Notice").length
    ).toBeGreaterThan(0);
  });
});

// --------------------------------------------------
// EnrollmentModal
// --------------------------------------------------

describe("EnrollmentModal", () => {
  let razorpayOptions;
  let openMock;
  let paymentFailedHandler;

  beforeEach(() => {
    vi.resetAllMocks();

    razorpayOptions = null;
    paymentFailedHandler = null;

    openMock = vi.fn();

    window.Razorpay = class RazorpayMock {
      constructor(options) {
        razorpayOptions = options;

        this.on = vi.fn((event, callback) => {
          if (event === "payment.failed") {
            paymentFailedHandler = callback;
          }
        });

        this.open = openMock;
      }
    };
  });

  afterEach(() => {
    delete window.Razorpay;
    delete window.__paymentFailed;
  });

  it("renders nothing when closed and handles Escape when open", () => {
    const onClose = vi.fn();

    const { rerender } = render(
      <MemoryRouter>
        <EnrollmentModal
          isOpen={false}
          onClose={onClose}
          programData={paymentProgram}
        />
      </MemoryRouter>
    );

    expect(
      screen.queryByRole("dialog")
    ).not.toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <EnrollmentModal
          isOpen={true}
          onClose={onClose}
          programData={paymentProgram}
        />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("dialog")
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(onClose).toHaveBeenCalled();
  });

  it("handles SDK load failure", async () => {
    loadRazorpay.mockResolvedValueOnce(false);

    renderEnrollmentModal({
      isOpen: true,
      onClose: vi.fn(),
      programData: paymentProgram,
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /proceed to pay/i,
      })
    );

    await waitFor(() => {
      expect(loadRazorpay).toHaveBeenCalled();
    });

    expect(
      createInternshipProgramPaymentOrder
    ).not.toHaveBeenCalled();

    expect(openMock).not.toHaveBeenCalled();
  });

  it("handles failed order response", async () => {
    loadRazorpay.mockResolvedValueOnce(true);

    createInternshipProgramPaymentOrder.mockResolvedValueOnce({
      data: {
        success: false,
        message: "Order failed",
      },
    });

    renderEnrollmentModal({
      isOpen: true,
      onClose: vi.fn(),
      programData: paymentProgram,
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /proceed to pay/i,
      })
    );

    await waitFor(() => {
      expect(
        createInternshipProgramPaymentOrder
      ).toHaveBeenCalled();
    });

    expect(openMock).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalled();
  });

  it("handles missing Razorpay key", async () => {
    const originalKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
    delete import.meta.env.VITE_RAZORPAY_KEY_ID;

    try {
      loadRazorpay.mockResolvedValueOnce(true);

      createInternshipProgramPaymentOrder.mockResolvedValueOnce({
        data: {
          success: true,
          data: {
            id: "order_no_key",
            amount: 1000,
            currency: "INR",
          },
        },
      });

      renderEnrollmentModal({
        isOpen: true,
        onClose: vi.fn(),
        programData: paymentProgram,
      });

      fireEvent.click(
        screen.getByRole("button", {
          name: /proceed to pay/i,
        })
      );

      await waitFor(() => {
        expect(
          createInternshipProgramPaymentOrder
        ).toHaveBeenCalled();
      });

      expect(openMock).not.toHaveBeenCalled();
      expect(toast.error).toHaveBeenCalled();
    } finally {
      if (originalKey !== undefined) {
        import.meta.env.VITE_RAZORPAY_KEY_ID = originalKey;
      }
    }
  });

  it("opens Razorpay and verifies successful payment", async () => {
    const onClose = vi.fn();

    loadRazorpay.mockResolvedValueOnce(true);

    createInternshipProgramPaymentOrder.mockResolvedValueOnce({
      data: {
        success: true,
        data: {
          id: "order_1",
          amount: 1000,
          currency: "INR",
          keyId: "rzp_test",
        },
      },
    });

    verifyInternshipProgramPayment.mockResolvedValueOnce({
      data: {
        success: true,
      },
    });

    renderEnrollmentModal({
      isOpen: true,
      onClose,
      programData: paymentProgram,
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /proceed to pay/i,
      })
    );

    await waitFor(() => {
      expect(openMock).toHaveBeenCalled();
    });

    expect(razorpayOptions).toBeTruthy();
    expect(razorpayOptions.handler).toBeTypeOf("function");

    await act(async () => {
      await razorpayOptions.handler({
        razorpay_order_id: "order_1",
        razorpay_payment_id: "pay_1",
        razorpay_signature: "sig",
      });
    });

    expect(
      verifyInternshipProgramPayment
    ).toHaveBeenCalledWith({
      razorpay_order_id: "order_1",
      razorpay_payment_id: "pay_1",
      razorpay_signature: "sig",
    });

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });

    expect(toast.success).toHaveBeenCalled();
  });

  it("handles payment verification failure", async () => {
    loadRazorpay.mockResolvedValueOnce(true);

    createInternshipProgramPaymentOrder.mockResolvedValueOnce({
      data: {
        success: true,
        data: {
          id: "order_1",
          amount: 1000,
          currency: "INR",
          keyId: "rzp_test",
        },
      },
    });

    verifyInternshipProgramPayment.mockResolvedValueOnce({
      data: {
        success: false,
        message: "Verification failed",
      },
    });

    renderEnrollmentModal({
      isOpen: true,
      onClose: vi.fn(),
      programData: paymentProgram,
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /proceed to pay/i,
      })
    );

    await waitFor(() => {
      expect(openMock).toHaveBeenCalled();
    });

    await act(async () => {
      await razorpayOptions.handler({
        razorpay_order_id: "order_1",
        razorpay_payment_id: "pay_1",
        razorpay_signature: "sig",
      });
    });

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalled();
    });

    expect(
      verifyInternshipProgramPayment
    ).toHaveBeenCalled();
  });

  it("handles Razorpay payment failure and cancellation", async () => {
    loadRazorpay.mockResolvedValueOnce(true);

    createInternshipProgramPaymentOrder.mockResolvedValueOnce({
      data: {
        success: true,
        data: {
          id: "order_1",
          amount: 1000,
          currency: "INR",
          keyId: "rzp_test",
        },
      },
    });

    renderEnrollmentModal({
      isOpen: true,
      onClose: vi.fn(),
      programData: paymentProgram,
    });

    const payButton = screen.getByRole("button", {
      name: /proceed to pay/i,
    });

    fireEvent.click(payButton);

    await waitFor(() => {
      expect(openMock).toHaveBeenCalled();
    });

    expect(paymentFailedHandler).toBeTypeOf("function");

    // Checkout cancellation should reset the submitting state.
    act(() => {
      razorpayOptions.modal.ondismiss();
    });

    await waitFor(() => {
      expect(payButton).not.toBeDisabled();
    });

    // Actual Razorpay payment failure should trigger an error toast.
    act(() => {
      paymentFailedHandler({
        error: {
          description: "Declined",
        },
      });
    });

    expect(toast.error).toHaveBeenCalled();
  });
});

describe("InternshipEnrollmentDashboard", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders default enrollment dashboard matching student view", () => {
    render(
      <MemoryRouter>
        <InternshipEnrollmentDashboard />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Hireshala/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Student ID:/i)).toBeInTheDocument();
    expect(
      screen.getByText("Payment successful! Your internship enrollment is confirmed.")
    ).toBeInTheDocument();
    expect(screen.getByText("Selection Status")).toBeInTheDocument();
    expect(screen.getAllByText("Waiting List").length).toBeGreaterThan(0);
    expect(screen.getByText("Commitment Period")).toBeInTheDocument();
    expect(screen.getByText("30 Days")).toBeInTheDocument();
    expect(screen.getByText("Selection Timeline")).toBeInTheDocument();
    expect(screen.getByText("Enrollment Details")).toBeInTheDocument();
    expect(screen.getByText("Software Development Intern")).toBeInTheDocument();
    expect(screen.getByText("30-Day Selection Assurance")).toBeInTheDocument();
  });

  it("reads custom enrollment data from localStorage", () => {
    localStorage.setItem(
      "internshipEnrollment",
      JSON.stringify({
        enrollmentId: "HS-INT-2026-9999",
        role: "Data Analyst Intern",
        fee: "₹15,000 · Paid",
        status: "In Review",
        enrollmentDate: "01 Dec 2026",
        deadline: "31 December 2026",
        remainingDays: 20,
        daysPassed: 10,
        totalDays: 30,
      })
    );

    render(
      <MemoryRouter>
        <InternshipEnrollmentDashboard />
      </MemoryRouter>
    );

    expect(screen.getByText("HS-INT-2026-9999")).toBeInTheDocument();
    expect(screen.getByText("Data Analyst Intern")).toBeInTheDocument();
    expect(screen.getByText("₹15,000 · Paid")).toBeInTheDocument();
    expect(screen.getAllByText("In Review").length).toBeGreaterThan(0);
    expect(screen.getByText("20 Days")).toBeInTheDocument();
    expect(screen.getByText("Day 10 / 30")).toBeInTheDocument();
  });
});

