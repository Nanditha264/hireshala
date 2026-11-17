
import React from "react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";

import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import { MemoryRouter, useLocation } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";

import AdminSearchBar from "../components/admin/common/AdminSearchBar";
import AdminFilterTabs from "../components/admin/common/AdminFilterTabs";
import AdminStatusBadge from "../components/admin/common/AdminStatusBadge";
import AdminPageHeader from "../components/admin/common/AdminPageHeader";
import BackButton from "../components/admin/common/BackButton";

/* ---------------------------------------------------
   AdminSearchBar
--------------------------------------------------- */

describe("AdminSearchBar", () => {
  it("renders with default placeholder and empty value", () => {
    render(<AdminSearchBar />);

    expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument();
  });

  it("renders a supplied value and custom placeholder", () => {
    render(
      <AdminSearchBar
        value="Nitin"
        placeholder="Search users..."
      />
    );

    expect(screen.getByPlaceholderText("Search users...")).toHaveValue("Nitin");
    expect(screen.getByRole("button", { name: "Clear search" })).toBeInTheDocument();
  });

  it("calls onChange when the input changes", () => {
  const onChange = vi.fn();

  function TestWrapper() {
    const [value, setValue] = React.useState("");

    return (
      <AdminSearchBar
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setValue(event.target.value);
        }}
      />
    );
  }

  render(<TestWrapper />);

  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "admin" },
  });

  expect(onChange).toHaveBeenCalledWith("admin");
  expect(screen.getByRole("textbox")).toHaveValue("admin");
});

  it("calls onClear when the clear button is clicked", () => {
    const onClear = vi.fn();
    const onChange = vi.fn();

    render(
      <AdminSearchBar
        value="test"
        onClear={onClear}
        onChange={onChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("clears the input through onChange when onClear is not provided", () => {
    const onChange = vi.fn();

    render(<AdminSearchBar value="hello" onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(onChange).toHaveBeenCalledWith({
      target: { value: "" },
    });
  });

  it("does nothing when clearing without onClear or onChange", () => {
    render(<AdminSearchBar value="hello" />);

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(screen.getByRole("textbox")).toHaveValue("hello");
  });

  it("supports disabled state and custom class names", () => {
    const { container } = render(
      <AdminSearchBar
        disabled
        className="custom-wrapper"
        inputClassName="custom-input"
        aria-label="Admin search"
      />
    );

    expect(screen.getByRole("textbox", { name: "Admin search" })).toBeDisabled();
    expect(container.firstChild).toHaveClass("custom-wrapper");
    expect(screen.getByRole("textbox")).toHaveClass("custom-input");
  });

  it("passes additional props to the input", () => {
    render(
      <AdminSearchBar
        value=""
        name="admin-search"
        autoComplete="off"
        data-testid="search-input"
      />
    );

    const input = screen.getByTestId("search-input");

    expect(input).toHaveAttribute("name", "admin-search");
    expect(input).toHaveAttribute("autocomplete", "off");
  });
});

/* ---------------------------------------------------
   AdminFilterTabs
--------------------------------------------------- */

describe("AdminFilterTabs", () => {
  it("renders nothing when tabs are empty", () => {
    const { container } = render(<AdminFilterTabs tabs={[]} />);

    expect(container.firstChild).toBeNull();
  });

  it("renders nothing when tabs are not supplied", () => {
    const { container } = render(<AdminFilterTabs />);

    expect(container.firstChild).toBeNull();
  });

  it("renders string tabs and calls onTabChange", () => {
    const onTabChange = vi.fn();

    render(
      <AdminFilterTabs
        tabs={["All", "Active", "Pending"]}
        activeTab="All"
        onTabChange={onTabChange}
      />
    );

    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Active" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Pending" }));

    expect(onTabChange).toHaveBeenCalledWith("Pending");
  });

  it("renders object tabs using id and label", () => {
    const onTabChange = vi.fn();

    render(
      <AdminFilterTabs
        tabs={[
          { id: "all-users", label: "All Users" },
          { id: "active-users", label: "Active Users" },
        ]}
        activeTab="all-users"
        onTabChange={onTabChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Active Users" }));

    expect(onTabChange).toHaveBeenCalledWith("active-users");
  });

  it("supports value and name fallbacks for object tabs", () => {
    const onTabChange = vi.fn();

    render(
      <AdminFilterTabs
        tabs={[
          { value: "pending", name: "Pending Requests" },
          { label: "Completed" },
        ]}
        onTabChange={onTabChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Pending Requests" }));
    expect(onTabChange).toHaveBeenCalledWith("pending");

    fireEvent.click(screen.getByRole("button", { name: "Completed" }));
    expect(onTabChange).toHaveBeenLastCalledWith("Completed");
  });

  it("renders tab counts when provided", () => {
    render(
      <AdminFilterTabs
        tabs={[
          { id: "all", label: "All", count: 20 },
          { id: "active", label: "Active", count: 8 },
        ]}
        activeTab="all"
      />
    );

    expect(screen.getByText("(20)")).toBeInTheDocument();
    expect(screen.getByText("(8)")).toBeInTheDocument();
  });

  it("does not render a count when it is undefined", () => {
    render(
      <AdminFilterTabs
        tabs={[{ id: "all", label: "All" }]}
        activeTab="all"
      />
    );

    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.queryByText(/\(\d+\)/)).not.toBeInTheDocument();
  });

  it("supports tabs without an onTabChange callback", () => {
    render(
      <AdminFilterTabs
        tabs={["All", "Active"]}
        activeTab="All"
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Active" }));

    expect(screen.getByRole("button", { name: "Active" })).toBeInTheDocument();
  });

  it("applies the active tab styling", () => {
    render(
      <AdminFilterTabs
        tabs={["All", "Active"]}
        activeTab="All"
      />
    );

    expect(screen.getByRole("button", { name: "All" })).toHaveClass("bg-[#005DF6]");
    expect(screen.getByRole("button", { name: "Active" })).toHaveClass("bg-white");
  });

  it("supports a custom class name", () => {
    const { container } = render(
      <AdminFilterTabs
        tabs={["All"]}
        className="custom-tabs"
      />
    );

    expect(container.firstChild).toHaveClass("custom-tabs");
  });
});

/* ---------------------------------------------------
   AdminStatusBadge
--------------------------------------------------- */

describe("AdminStatusBadge", () => {
  it("renders the supplied status", () => {
    render(<AdminStatusBadge status="active" />);

    expect(screen.getByText("active")).toBeInTheDocument();
  });

  it("uses the supplied label instead of the status", () => {
    render(
      <AdminStatusBadge
        status="active"
        label="Currently Active"
      />
    );

    expect(screen.getByText("Currently Active")).toBeInTheDocument();
    expect(screen.queryByText("active")).not.toBeInTheDocument();
  });

  it("renders Unknown when neither status nor label is provided", () => {
    render(<AdminStatusBadge />);

    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });

  it.each(["active", "success", "verified", "approved"])(
    "applies the success theme for %s status",
    (status) => {
      const { container } = render(<AdminStatusBadge status={status} />);

      expect(container.firstChild).toHaveClass("bg-emerald-50");
    }
  );

  it.each(["disabled", "pending", "warning"])(
    "applies the warning theme for %s status",
    (status) => {
      const { container } = render(<AdminStatusBadge status={status} />);

      expect(container.firstChild).toHaveClass("bg-amber-50");
    }
  );

  it.each(["rejected", "blocked", "failed"])(
    "applies the danger theme for %s status",
    (status) => {
      const { container } = render(<AdminStatusBadge status={status} />);

      expect(container.firstChild).toHaveClass("bg-rose-50");
    }
  );

  it.each(["info", "primary"])(
    "applies the info theme for %s status",
    (status) => {
      const { container } = render(<AdminStatusBadge status={status} />);

      expect(container.firstChild).toHaveClass("bg-blue-50");
    }
  );

  it("normalizes status casing and whitespace", () => {
    const { container } = render(
      <AdminStatusBadge status=" ACTIVE " />
    );

    expect(container.firstChild).toHaveClass("bg-emerald-50");
  });

  it("uses the fallback theme for an unknown status", () => {
    const { container } = render(
      <AdminStatusBadge status="custom-status" />
    );

    expect(container.firstChild).toHaveClass("bg-slate-50");
  });

  it("uses the label as the theme fallback when status is empty", () => {
    const { container } = render(
      <AdminStatusBadge status="" label="pending" />
    );

    expect(container.firstChild).toHaveClass("bg-amber-50");
  });

  it("renders an optional status dot", () => {
    const { container } = render(
      <AdminStatusBadge status="active" showDot />
    );

    expect(container.firstChild.querySelector(".bg-current")).toBeInTheDocument();
  });

  it("does not render a dot by default", () => {
    const { container } = render(
      <AdminStatusBadge status="active" />
    );

    expect(container.firstChild.querySelector(".bg-current")).toBeNull();
  });

  it("supports a custom class name", () => {
    const { container } = render(
      <AdminStatusBadge status="active" className="custom-badge" />
    );

    expect(container.firstChild).toHaveClass("custom-badge");
  });
});

/* ---------------------------------------------------
   AdminPageHeader
--------------------------------------------------- */

describe("AdminPageHeader", () => {
  it("renders the title", () => {
    render(<AdminPageHeader title="User Management" />);

    expect(
      screen.getByRole("heading", { name: "User Management" })
    ).toBeInTheDocument();
  });

  it("renders the subtitle when provided", () => {
    render(
      <AdminPageHeader
        title="Dashboard"
        subtitle="Manage your platform"
      />
    );

    expect(screen.getByText("Manage your platform")).toBeInTheDocument();
  });

  it("renders the badge with the default emerald tone", () => {
    const { container } = render(
      <AdminPageHeader title="Dashboard" badge="Admin" />
    );

    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(container.querySelector(".bg-emerald-50")).toBeInTheDocument();
  });

  it.each([
    ["blue", "bg-blue-50"],
    ["amber", "bg-amber-50"],
    ["slate", "bg-slate-100"],
  ])("applies the %s badge tone", (badgeTone, expectedClass) => {
    const { container } = render(
      <AdminPageHeader
        title="Dashboard"
        badge="Status"
        badgeTone={badgeTone}
      />
    );

    expect(container.querySelector(`.${expectedClass}`)).toBeInTheDocument();
  });

  it("uses the default emerald tone for an unknown badge tone", () => {
    const { container } = render(
      <AdminPageHeader
        title="Dashboard"
        badge="Status"
        badgeTone="unknown"
      />
    );

    expect(container.querySelector(".bg-emerald-50")).toBeInTheDocument();
  });

  it("renders a component icon", () => {
    const { container } = render(
      <AdminPageHeader
        title="Dashboard"
        icon={SearchIcon}
      />
    );

    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders an already-created icon element", () => {
    render(
      <AdminPageHeader
        title="Dashboard"
        icon={<span data-testid="custom-icon">Icon</span>}
      />
    );

    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("does not render an icon when none is supplied", () => {
    const { container } = render(
      <AdminPageHeader title="Dashboard" />
    );

    expect(container.querySelector("svg")).toBeNull();
  });

  it("renders action content", () => {
    render(
      <AdminPageHeader
        title="Dashboard"
        actions={<button type="button">Create User</button>}
      />
    );

    expect(
      screen.getByRole("button", { name: "Create User" })
    ).toBeInTheDocument();
  });

  it("does not render an actions container when actions are absent", () => {
    const { container } = render(
      <AdminPageHeader title="Dashboard" />
    );

    expect(container.querySelector(".shrink-0.self-start")).toBeNull();
  });

  it("applies the plain variant", () => {
    const { container } = render(
      <AdminPageHeader
        title="Dashboard"
        variant="plain"
      />
    );

    expect(container.firstChild).toHaveClass("w-full");
    expect(container.firstChild).not.toHaveClass("bg-white");
  });

  it("uses the card variant by default", () => {
    const { container } = render(
      <AdminPageHeader title="Dashboard" />
    );

    expect(container.firstChild).toHaveClass("bg-white");
    expect(container.firstChild).toHaveClass("rounded-2xl");
  });

  it("supports a custom class name", () => {
    const { container } = render(
      <AdminPageHeader
        title="Dashboard"
        className="custom-header"
      />
    );

    expect(container.firstChild).toHaveClass("custom-header");
  });
});

/* ---------------------------------------------------
   BackButton
--------------------------------------------------- */

function CurrentLocation() {
  const location = useLocation();

  return <div data-testid="current-location">{location.pathname}</div>;
}

describe("BackButton", () => {
  it("renders the back button", () => {
    render(
      <MemoryRouter>
        <BackButton />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("button", { name: "Go back" })
    ).toBeInTheDocument();

    expect(screen.getByText("Back")).toBeInTheDocument();
  });

  it("navigates to the previous route when clicked", () => {
    render(
      <MemoryRouter initialEntries={["/previous", "/current"]} initialIndex={1}>
        <BackButton />
        <CurrentLocation />
      </MemoryRouter>
    );

    expect(screen.getByTestId("current-location")).toHaveTextContent("/current");

    fireEvent.click(screen.getByRole("button", { name: "Go back" }));

    expect(screen.getByTestId("current-location")).toHaveTextContent("/previous");
  });

  it("renders correctly when there is no previous route", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <BackButton />
        <CurrentLocation />
      </MemoryRouter>
    );

    expect(screen.getByTestId("current-location")).toHaveTextContent("/dashboard");
    expect(
      screen.getByRole("button", { name: "Go back" })
    ).toBeInTheDocument();
  });
});

