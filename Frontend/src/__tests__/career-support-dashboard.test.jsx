import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", () => ({ useNavigate: () => mockNavigate }));
vi.mock("react-hot-toast", () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));
vi.mock("../services/candidate/careerGuidanceApi", () => ({
  getCareerDashboardData: vi.fn(),
  createSupportTicket: vi.fn(),
  completeSupportTicket: vi.fn(),
}));
vi.mock("../components/admin/common/CommonPagination", () => ({
  default: ({ currentPage, totalPages, onPageChange, onRowsPerPageChange }) => (
    <div>
      <span data-testid="pagination">{currentPage}/{totalPages}</span>
      <button onClick={() => onPageChange(currentPage + 1)}>Next page</button>
      <button onClick={() => onRowsPerPageChange(3)}>Show three rows</button>
    </div>
  ),
}));

import CareerSupportDashboard from "../pages/Candidate/CareerGuidance/CareerSupportDashboard";
import BookingTimeline from "../pages/Candidate/CareerGuidance/BookingTimeline";
import toast from "react-hot-toast";
import {
  completeSupportTicket,
  createSupportTicket,
  getCareerDashboardData,
} from "../services/candidate/careerGuidanceApi";

const success = (data) => ({ success: true, data: { data } });
const makeHistory = (count) => Array.from({ length: count }, (_, index) => ({
  id: `session-${index + 1}`,
  date: `2026-01-${String(index + 1).padStart(2, "0")}`,
  time: "2 PM",
  topic: `Session topic ${index + 1}`,
  status: "Completed",
}));
const activePlan = {
  isActive: true,
  type: "Three Months",
  amount: "₹899",
  enrollmentDate: "2026-01-01",
  expiryDate: "2026-04-01",
  totalSessions: 6,
};

describe("CareerSupportDashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    getCareerDashboardData.mockResolvedValue(success({
      plan: activePlan,
      sessionHistory: [],
      activeTicket: null,
    }));
  });

  it("shows loading errors and retries the dashboard request", async () => {
    getCareerDashboardData
      .mockResolvedValueOnce({ success: false, message: "Dashboard unavailable" })
      .mockResolvedValueOnce(success({ plan: activePlan, sessionHistory: [], activeTicket: null }));
    render(<CareerSupportDashboard />);

    expect(screen.getByText(/Loading your Career Support plan/i)).toBeInTheDocument();
    expect(await screen.findByText("Dashboard unavailable")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("Plan Details")).toBeInTheDocument();
  });

  it("offers a route to available plans when the account has no plan", async () => {
    getCareerDashboardData.mockResolvedValue(success({ plan: null }));
    render(<CareerSupportDashboard />);

    fireEvent.click(await screen.findByRole("button", { name: "View plans" }));
    expect(mockNavigate).toHaveBeenCalledWith("/student/career-support");
  });

  it("keeps the BookingTimeline entry point connected to the dashboard", async () => {
    render(<BookingTimeline />);
    expect(await screen.findByText("Plan Details")).toBeInTheDocument();
  });

  it("shows plan usage, paginates history, validates and creates a ticket", async () => {
    getCareerDashboardData.mockResolvedValue(success({
      plan: { ...activePlan, totalSessions: 12 },
      sessionHistory: makeHistory(6),
      activeTicket: null,
    }));
    createSupportTicket.mockResolvedValue(success({
      ticketId: "ticket-123",
      topic: "Resume help",
      status: "Open",
      raisedDate: "2026-02-01",
      availability: "2 PM–4 PM",
      summary: "Review my resume",
    }));
    render(<CareerSupportDashboard />);

    expect(await screen.findByText("Plan Details")).toBeInTheDocument();
    expect(screen.getByText("50% used")).toBeInTheDocument();
    expect(screen.getByText("Session topic 1")).toBeInTheDocument();
    expect(screen.queryByText("Session topic 6")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("Session topic 6")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show three rows" }));
    expect(screen.getByTestId("pagination")).toHaveTextContent("1/2");

    fireEvent.click(screen.getByRole("button", { name: "Raise a Ticket" }));
    fireEvent.change(screen.getByPlaceholderText("What do you need help with?"), {
      target: { value: " " },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit Ticket" }));
    expect(toast.error).toHaveBeenCalledWith("Enter a subject and select your availability.");

    fireEvent.change(screen.getByPlaceholderText("What do you need help with?"), {
      target: { value: " Resume help " },
    });
    fireEvent.change(screen.getByPlaceholderText("Briefly describe your request..."), {
      target: { value: " Review my resume " },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit Ticket" }));
    await waitFor(() => expect(createSupportTicket).toHaveBeenCalledWith({
      topic: "Resume help",
      availability: "2 PM–4 PM",
      summary: "Review my resume",
    }));
    expect(await screen.findByText("Ticket ID: ticket-123")).toBeInTheDocument();
  });

  it("completes an active ticket and reloads the dashboard", async () => {
    getCareerDashboardData
      .mockResolvedValueOnce(success({
        plan: activePlan,
        sessionHistory: [],
        activeTicket: {
          ticketId: "ticket-456",
          topic: "Interview preparation",
          status: "Open",
          raisedDate: "2026-02-01",
          availability: "4 PM–6 PM",
          summary: "Practice questions",
        },
      }))
      .mockResolvedValueOnce(success({
        plan: activePlan,
        sessionHistory: makeHistory(1),
        activeTicket: null,
      }));
    completeSupportTicket.mockResolvedValue(success({}));
    render(<CareerSupportDashboard />);

    fireEvent.click(await screen.findByRole("button", { name: /mark as completed/i }));
    await waitFor(() => expect(completeSupportTicket).toHaveBeenCalledWith("ticket-456"));
    await waitFor(() => expect(getCareerDashboardData).toHaveBeenCalledTimes(2));
    expect(toast.success).toHaveBeenCalledWith("Session completed and recorded in history!");
    expect(await screen.findByText("Session topic 1")).toBeInTheDocument();
  });

  it("reports ticket creation and completion failures", async () => {
    const ticket = {
      ticketId: "ticket-error",
      topic: "Resume help",
      status: "Open",
      raisedDate: "2026-02-01",
      availability: "2 PM–4 PM",
      summary: "Review my resume",
    };
    getCareerDashboardData.mockResolvedValue(success({
      plan: activePlan,
      sessionHistory: [],
      activeTicket: null,
    }));
    createSupportTicket
      .mockResolvedValueOnce({ success: false, message: "Ticket service failed" })
      .mockResolvedValueOnce(success({}));
    const firstRender = render(<CareerSupportDashboard />);

    fireEvent.click(await screen.findByRole("button", { name: "Raise a Ticket" }));
    fireEvent.change(screen.getByPlaceholderText("What do you need help with?"), {
      target: { value: "Resume help" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit Ticket" }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith("Ticket service failed"));

    fireEvent.click(screen.getByRole("button", { name: "Submit Ticket" }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith(
      "The server did not return the created support ticket.",
    ));

    firstRender.unmount();
    getCareerDashboardData.mockResolvedValue(success({
      plan: activePlan,
      sessionHistory: [],
      activeTicket: ticket,
    }));
    completeSupportTicket.mockResolvedValue({ success: false, message: "Completion failed" });
    const { unmount } = render(<CareerSupportDashboard />);
    fireEvent.click(await screen.findByRole("button", { name: /mark as completed/i }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith("Completion failed"));
    unmount();
  });

  it("disables ticket creation when the plan has expired or sessions are exhausted", async () => {
    getCareerDashboardData.mockResolvedValue(success({
      plan: { ...activePlan, isActive: false, totalSessions: 1 },
      sessionHistory: makeHistory(1),
      activeTicket: null,
    }));
    render(<CareerSupportDashboard />);
    expect(await screen.findByText("Plan expired")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Raise a Ticket" })).not.toBeInTheDocument();
  });

  it("shows exhausted sessions for an active plan", async () => {
    getCareerDashboardData.mockResolvedValue(success({
      plan: { ...activePlan, totalSessions: 1 },
      sessionHistory: makeHistory(1),
      activeTicket: null,
    }));
    render(<CareerSupportDashboard />);
    expect(await screen.findByText("Plan sessions used")).toBeInTheDocument();
  });

  it("re-exports CareerSupportDashboard via BookingTimeline", () => {
    expect(BookingTimeline).toBe(CareerSupportDashboard);
  });
});
