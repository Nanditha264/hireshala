import { describe, it, expect, vi, beforeEach } from "vitest";

const api = vi.hoisted(() => ({ get: vi.fn(), patch: vi.fn() }));

vi.mock("../../../utils/privateApi", () => ({ default: api }));

import { getCareerSupportTickets, updateCareerSupportTicketStatus } from "../career-support-tickets";

describe("career support tickets service", () => {
  beforeEach(() => {
    api.get.mockReset();
    api.patch.mockReset();
  });

  it("asks the admin endpoint for the tickets, without an error pop-up", async () => {
    api.get.mockResolvedValue({ data: { data: { tickets: [], stats: {} } } });

    const result = await getCareerSupportTickets();

    expect(api.get).toHaveBeenCalledWith("/admin/career-guidance/tickets", { skipToast: true });
    expect(result.success).toBe(true);
    expect(result.data.data.tickets).toEqual([]);
  });

  it("gives back a failed result, with the server's message, instead of throwing", async () => {
    api.get.mockRejectedValue({ response: { data: { message: "Forbidden" } }, message: "Request failed" });

    const result = await getCareerSupportTickets();

    expect(result.success).toBe(false);
    expect(result.message).toBe("Forbidden");
  });

  it("sends the new status for one ticket", async () => {
    api.patch.mockResolvedValue({ data: { data: { id: "t1", status: "Closed" } } });

    const result = await updateCareerSupportTicketStatus("t1", "Closed");

    expect(api.patch).toHaveBeenCalledWith(
      "/admin/career-guidance/tickets/t1/status",
      { status: "Closed" },
      { skipToast: true }
    );
    expect(result.success).toBe(true);
  });

  it("makes the ticket id safe to put in the address", async () => {
    api.patch.mockResolvedValue({ data: {} });

    await updateCareerSupportTicketStatus("a/b?c", "Pending");

    expect(api.patch.mock.calls[0][0]).toBe("/admin/career-guidance/tickets/a%2Fb%3Fc/status");
  });

  it("returns the reason when a change is refused", async () => {
    api.patch.mockRejectedValue({
      response: { data: { message: "This student already has another open ticket. Close it first." } },
    });

    const result = await updateCareerSupportTicketStatus("t1", "Pending");

    expect(result.success).toBe(false);
    expect(result.message).toContain("another open ticket");
  });
});
