import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TotalVacancies from "../../TotalVacancies/TotalVacancies";
import { getAdminVacanciesSummary } from "../../../../services/admin/admin-vacancies";

vi.mock("../../../../services/admin/admin-vacancies", () => ({
  getAdminVacanciesSummary: vi.fn(),
}));

vi.mock("../../../../components/admin/common", () => ({
  exportToCsv: vi.fn(),
}));

vi.mock("../../TotalVacancies/components/VacancyFilters", () => ({
  default: ({ setCategoryFilter }) => (
    <button type="button" onClick={() => setCategoryFilter("Job")}>
      Filter jobs
    </button>
  ),
}));

vi.mock("../../TotalVacancies/components/VacancyTable", () => ({
  default: () => null,
}));
vi.mock("../../TotalVacancies/components/VacancyDetailsModal", () => ({
  default: () => null,
}));

describe("TotalVacancies summary card", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows API totals, including zero, and keeps them unchanged by filters", async () => {
    getAdminVacanciesSummary.mockResolvedValue({
      success: true,
      data: { data: { totalOpenings: 0, totalVacancies: 0 } },
    });

    render(<TotalVacancies />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading vacancy summary..."
    );
    await screen.findByText("Total Active Vacancies");
    const totalCard = screen
      .getByText("Total Active Vacancies")
      .closest('[role="button"]');
    await waitFor(() => {
      expect(within(totalCard).getByText("openings")).toBeInTheDocument();
    });
    expect(within(totalCard).getByRole("heading")).toHaveTextContent("0");
    expect(totalCard).toHaveTextContent("0 vacancies");

    fireEvent.click(screen.getByRole("button", { name: "Filter jobs" }));

    expect(totalCard).toHaveTextContent("0");
    expect(totalCard).toHaveTextContent("0 vacancies");
    expect(getAdminVacanciesSummary).toHaveBeenCalledTimes(1);
  });

  it("shows an error and retries the summary request", async () => {
    getAdminVacanciesSummary
      .mockResolvedValueOnce({ success: false, message: "Network unavailable" })
      .mockResolvedValueOnce({
        success: true,
        data: { data: { totalOpenings: 17, totalVacancies: 4 } },
      });

    render(<TotalVacancies />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Network unavailable"
    );
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    await waitFor(() => {
      const totalCard = screen
        .getByText("Total Active Vacancies")
        .closest('[role="button"]');
      expect(totalCard).toHaveTextContent("17");
      expect(totalCard).toHaveTextContent("4 vacancies");
    });
    expect(getAdminVacanciesSummary).toHaveBeenCalledTimes(2);
  });

  it("surfaces thrown errors and incomplete summary responses", async () => {
    getAdminVacanciesSummary
      .mockRejectedValueOnce(new Error("Request failed"))
      .mockResolvedValueOnce({ success: true, data: { data: {} } });

    const { unmount } = render(<TotalVacancies />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Request failed");

    unmount();
    render(<TotalVacancies />);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Vacancy summary response is missing totals."
    );
  });
});
