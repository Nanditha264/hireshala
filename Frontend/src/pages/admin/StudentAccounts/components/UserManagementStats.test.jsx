import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import UserManagementStats, { MetricCard } from "./UserManagementStats";

describe("UserManagementStats", () => {
  it("renders all six cards with formatted values", () => {
    render(
      <UserManagementStats
        stats={{
          totalAccountsCreated: 12345,
          accountsCreatedToday: 5,
          accountsCreatedThisMonth: "1,200",
          accountsCreatedThisYear: "abc",
          incompleteProfile: null,
          completedProfile: undefined,
        }}
      />
    );
    expect(screen.getAllByRole("button")).toHaveLength(6);
    expect(screen.getByText((12345).toLocaleString())).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("1,200")).toBeInTheDocument(); // string -> number path
    expect(screen.getByText("abc")).toBeInTheDocument();   // NaN fallback
    expect(screen.getAllByText("0")).toHaveLength(2);      // null/undefined
  });

  it("renders with default props", () => {
    render(<UserManagementStats />);
    expect(screen.getAllByText("0")).toHaveLength(6);
  });

  it("renders full label with title attribute", () => {
    render(<MetricCard id="x" label="Total Accounts Created" value="1" />);
    const labelEl = screen.getByText("Total Accounts Created");
    expect(labelEl).toBeInTheDocument();
    expect(labelEl).toHaveAttribute("title", "Total Accounts Created");
  });

  it("calls onSelectMetric on click, Enter and Space only", () => {
    const onSelect = vi.fn();
    render(<UserManagementStats stats={{}} onSelectMetric={onSelect} />);
    const first = screen.getAllByRole("button")[0];

    fireEvent.click(first);
    fireEvent.keyDown(first, { key: "Enter" });
    fireEvent.keyDown(first, { key: " " });
    fireEvent.keyDown(first, { key: "a" });

    expect(onSelect).toHaveBeenCalledTimes(3);
    expect(onSelect).toHaveBeenCalledWith("total");
  });

  it("does not crash without onClick", () => {
    render(<MetricCard id="x" label="One" value="1" />);
    const btn = screen.getByRole("button");
    fireEvent.click(btn);
    fireEvent.keyDown(btn, { key: "Enter" });
    expect(btn).toBeInTheDocument();
  });

  it("applies active styling", () => {
    render(<UserManagementStats stats={{}} activeMetric="today" />);
    expect(screen.getAllByRole("button")[1].className).toContain("border-[#0A58D0]");
  });
});