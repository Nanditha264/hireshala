import { beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

vi.mock("../../../utils/privateApi", () => ({
  default: { get: vi.fn() },
}));

const renderSidebar = () =>
  render(
    <MemoryRouter initialEntries={["/admin/dashboard"]}>
      <AdminSidebar />
    </MemoryRouter>
  );

describe("AdminSidebar sub-admin visibility", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("shows every section to an admin", () => {
    localStorage.setItem("userRole", "admin");
    localStorage.setItem(
      "user",
      JSON.stringify({ email: "admin@example.com", role: "admin" })
    );

    renderSidebar();

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Student Accounts")).toBeInTheDocument();
    expect(screen.getByText("Payment Management")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("shows only granted sections to a sub-admin", () => {
    localStorage.setItem("userRole", "subadmin");
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: "sub@example.com",
        role: "subadmin",
        permissions: [
          { module: "dashboard", actions: ["view"] },
          { module: "payment-management", actions: ["view", "edit"] },
        ],
      })
    );

    renderSidebar();

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Payment Management")).toBeInTheDocument();
    expect(screen.queryByText("Student Accounts")).not.toBeInTheDocument();
    expect(screen.queryByText("Sub-admin Management")).not.toBeInTheDocument();
    expect(screen.queryByText("Settings")).not.toBeInTheDocument();
  });

  it("hides everything for a sub-admin with no grants", () => {
    localStorage.setItem("userRole", "subadmin");
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: "sub@example.com",
        role: "subadmin",
        permissions: [],
      })
    );

    renderSidebar();

    expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
    expect(screen.queryByText("Payment Management")).not.toBeInTheDocument();
  });
});
