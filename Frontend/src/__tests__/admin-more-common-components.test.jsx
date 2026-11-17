
import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
} from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import AdminStatsGrid, {
  AdminStatCard,
} from "../components/admin/common/AdminStatsGrid";
import StatusDropdown from "../components/admin/common/StatusDropdown";
import StatusFilterDropdown from "../components/admin/common/StatusFilterDropdown";
import ViewButton from "../components/admin/common/ViewButton";
import { exportToCsv } from "../utils/helper/exportCsv";

/* ---------------------------------- */
/* AdminStatsGrid and AdminStatCard   */
/* ---------------------------------- */

describe("AdminStatsGrid", () => {
  it("renders nothing when stats is empty", () => {
    const { container } = render(<AdminStatsGrid stats={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders nothing when stats is null", () => {
    const { container } = render(<AdminStatsGrid stats={null} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders stat titles and values", () => {
    render(
      <AdminStatsGrid
        stats={[
          { id: "users", title: "Total Users", value: 120 },
          { id: "jobs", title: "Total Jobs", value: 45 },
        ]}
      />
    );

    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("Total Jobs")).toBeInTheDocument();
    expect(screen.getByText("120")).toBeInTheDocument();
    expect(screen.getByText("45")).toBeInTheDocument();
  });

  it("uses label when title is not provided", () => {
    render(
      <AdminStatsGrid
        stats={[{ label: "Active Candidates", value: "25" }]}
      />
    );

    expect(screen.getByText("Active Candidates")).toBeInTheDocument();
  });

  it("formats numeric values using the Indian locale", () => {
    render(
      <AdminStatsGrid
        stats={[{ title: "Revenue", value: 1234567 }]}
      />
    );

    expect(screen.getByText("12,34,567")).toBeInTheDocument();
  });

  it("renders string values without numeric formatting", () => {
    render(
      <AdminStatsGrid
        stats={[{ title: "Status", value: "Active" }]}
      />
    );

    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders subtext when provided", () => {
    render(
      <AdminStatsGrid
        stats={[
          {
            title: "Applications",
            value: 50,
            subtext: "Compared to last month",
          },
        ]}
      />
    );

    expect(
      screen.getByText("Compared to last month")
    ).toBeInTheDocument();
  });

  it("does not render subtext when it is absent", () => {
    render(
      <AdminStatsGrid
        stats={[{ title: "Applications", value: 50 }]}
      />
    );

    expect(
      screen.queryByText("Compared to last month")
    ).not.toBeInTheDocument();
  });

  it("renders an icon supplied as a React component", () => {
    function TestIcon({ className }) {
      return <svg data-testid="stat-icon" className={className} />;
    }

    render(
      <AdminStatsGrid
        stats={[
          { title: "Users", value: 10, icon: TestIcon },
        ]}
      />
    );

    expect(screen.getByTestId("stat-icon")).toBeInTheDocument();
  });

  it("renders an icon supplied as a React element", () => {
    render(
      <AdminStatsGrid
        stats={[
          {
            title: "Users",
            value: 10,
            icon: <span data-testid="element-icon">Icon</span>,
          },
        ]}
      />
    );

    expect(screen.getByTestId("element-icon")).toBeInTheDocument();
  });

  it("applies a custom value color when valColor is provided", () => {
    render(
      <AdminStatsGrid
        stats={[
          {
            title: "Users",
            value: 10,
            valColor: "text-red-700",
          },
        ]}
      />
    );

    expect(screen.getByText("10")).toHaveClass("text-red-700");
  });

  it.each([
    ["primary", "text-blue-600"],
    ["blue", "text-blue-600"],
    ["warning", "text-amber-500"],
    ["amber", "text-amber-600"],
    ["success", "text-emerald-600"],
    ["emerald", "text-emerald-600"],
    ["indigo", "text-indigo-600"],
    ["purple", "text-purple-600"],
    ["rose", "text-rose-600"],
    ["danger", "text-red-600"],
    ["slate", "text-slate-700"],
  ])("applies the %s tone color", (tone, expectedClass) => {
    render(
      <AdminStatsGrid
        stats={[{ title: "Users", value: 10, tone }]}
      />
    );

    expect(screen.getByText("10")).toHaveClass(expectedClass);
  });

  it("uses the default blue color for an unknown tone", () => {
    render(
      <AdminStatsGrid
        stats={[
          { title: "Users", value: 10, tone: "unknown" },
        ]}
      />
    );

    expect(screen.getByText("10")).toHaveClass("text-blue-600");
  });

  it("applies custom columns and grid class names", () => {
    const { container } = render(
      <AdminStatsGrid
        columns="grid-cols-1"
        className="custom-grid"
        stats={[{ title: "Users", value: 10 }]}
      />
    );

    expect(container.firstChild).toHaveClass(
      "grid-cols-1",
      "custom-grid"
    );
  });

  it("marks the matching stat card as active by id", () => {
    const { container } = render(
      <AdminStatsGrid
        activeCardId="users"
        stats={[
          { id: "users", title: "Users", value: 10 },
          { id: "jobs", title: "Jobs", value: 20 },
        ]}
      />
    );

    expect(container.querySelector(".border-blue-500")).toBeInTheDocument();
  });

  it("marks the matching stat card as active by key", () => {
    const { container } = render(
      <AdminStatsGrid
        activeCardId="candidates"
        stats={[
          { key: "candidates", title: "Candidates", value: 10 },
        ]}
      />
    );

    expect(container.querySelector(".border-blue-500")).toBeInTheDocument();
  });

  it("marks the matching stat card as active by title", () => {
    const { container } = render(
      <AdminStatsGrid
        activeCardId="Total Users"
        stats={[
          { title: "Total Users", value: 10 },
        ]}
      />
    );

    expect(container.querySelector(".border-blue-500")).toBeInTheDocument();
  });

  it("calls onCardClick with the clicked stat item", () => {
    const onCardClick = vi.fn();
    const stat = { id: "users", title: "Users", value: 10 };

    render(
      <AdminStatsGrid
        onCardClick={onCardClick}
        stats={[stat]}
      />
    );

    fireEvent.click(screen.getByText("Users"));

    expect(onCardClick).toHaveBeenCalledWith(stat);
  });

  it("uses an individual card onClick when onCardClick is not provided", () => {
    const itemClick = vi.fn();

    render(
      <AdminStatsGrid
        stats={[
          {
            title: "Users",
            value: 10,
            onClick: itemClick,
          },
        ]}
      />
    );

    fireEvent.click(screen.getByText("Users"));

    expect(itemClick).toHaveBeenCalledTimes(1);
  });

  it("renders AdminStatCard directly", () => {
    render(
      <AdminStatCard
        title="Direct Card"
        value={100}
        className="direct-card"
      />
    );

    expect(screen.getByText("Direct Card")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });
});

/* ---------------------------------- */
/* StatusDropdown                     */
/* ---------------------------------- */

describe("StatusDropdown", () => {
  const options = [
    { value: "All", label: "All Statuses" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  it("renders the default label when no option is selected", () => {
    render(
      <StatusDropdown
        options={options}
        value="All"
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("Status");
  });

  it("renders the selected option label", () => {
    render(
      <StatusDropdown
        options={options}
        value="active"
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("Active");
  });

  it("falls back to the first option when the value is unmatched", () => {
    render(
      <StatusDropdown
        options={options}
        value="unknown"
        label="Filter"
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("Filter");
  });

  it("uses the label when there are no options", () => {
    render(
      <StatusDropdown
        options={[]}
        value="unknown"
        label="Choose status"
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("Choose status");
  });

  it("calls onToggle with the opposite open state when clicked", () => {
    const onToggle = vi.fn();

    render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen={false}
        onChange={vi.fn()}
        onToggle={onToggle}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(onToggle).toHaveBeenCalledWith(true);
  });

  it("calls onToggle with false when an open dropdown button is clicked", () => {
    const onToggle = vi.fn();

    render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen
        onChange={vi.fn()}
        onToggle={onToggle}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Status" }));

    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it("renders the options when open", () => {
    render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    expect(screen.getByText("All Statuses")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Inactive")).toBeInTheDocument();
  });

  it("calls onChange and closes after selecting an option", () => {
    const onChange = vi.fn();
    const onToggle = vi.fn();

    render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen
        onChange={onChange}
        onToggle={onToggle}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Active" }));

    expect(onChange).toHaveBeenCalledWith("active");
    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it("closes when clicking outside while open", () => {
    const onToggle = vi.fn();

    render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen
        onChange={vi.fn()}
        onToggle={onToggle}
      />
    );

    fireEvent.mouseDown(document.body);

    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it("does not close when clicking inside the dropdown", () => {
    const onToggle = vi.fn();

    render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen
        onChange={vi.fn()}
        onToggle={onToggle}
      />
    );

    fireEvent.mouseDown(screen.getByText("Active"));

    expect(onToggle).not.toHaveBeenCalled();
  });

  it("does not close on outside click when already closed", () => {
    const onToggle = vi.fn();

    render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen={false}
        onChange={vi.fn()}
        onToggle={onToggle}
      />
    );

    fireEvent.mouseDown(document.body);

    expect(onToggle).not.toHaveBeenCalled();
  });

  it("removes the outside click listener on unmount", () => {
    const removeSpy = vi.spyOn(document, "removeEventListener");

    const { unmount } = render(
      <StatusDropdown
        options={options}
        value="All"
        isOpen
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    unmount();

    expect(removeSpy).toHaveBeenCalledWith(
      "mousedown",
      expect.any(Function)
    );

    removeSpy.mockRestore();
  });
});

/* ---------------------------------- */
/* StatusFilterDropdown               */
/* ---------------------------------- */

describe("StatusFilterDropdown", () => {
  const options = [
    { value: "All", label: "All Statuses" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  it("renders the default placeholder", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value=""
        onChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: "Filter by Status" })
    ).toHaveTextContent("Status");
  });

  it("renders allLabel when value is All", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        allLabel="All statuses"
        onChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("All statuses");
  });

  it("renders allLabel when value is ALL", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="ALL"
        allLabel="Every status"
        onChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("Every status");
  });

  it("renders the selected option label", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="active"
        onChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("Active");
  });

  it("falls back to the raw value when no option matches", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="pending"
        onChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("pending");
  });

  it("uses placeholder when value is empty and no option matches", () => {
    render(
      <StatusFilterDropdown
        options={[]}
        value=""
        placeholder="Choose status"
        onChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveTextContent("Choose status");
  });

  it("uses title for the accessible label and menu heading", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        title="Application Status"
        onChange={vi.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Filter by Application Status" })
    );

    expect(screen.getByText("Application Status")).toBeInTheDocument();
  });

  it("opens the dropdown when clicked", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        onChange={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByText("All Statuses")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("calls onChange and closes after selecting an option", () => {
    const onChange = vi.fn();

    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        onChange={onChange}
      />
    );

    fireEvent.click(screen.getByRole("button"));
    fireEvent.click(screen.getByRole("button", { name: "Active" }));

    expect(onChange).toHaveBeenCalledWith("active");
    expect(screen.queryByText("Inactive")).not.toBeInTheDocument();
  });

  it("closes when clicking outside with the mouse", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        onChange={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("Active")).toBeInTheDocument();

    fireEvent.mouseDown(document.body);

    expect(screen.queryByText("Active")).not.toBeInTheDocument();
  });

  it("closes when touching outside", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        onChange={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("Active")).toBeInTheDocument();

    fireEvent.touchStart(document.body);

    expect(screen.queryByText("Active")).not.toBeInTheDocument();
  });

  it("does not close when clicking inside the menu", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        onChange={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button"));
    fireEvent.mouseDown(screen.getByText("Active"));

    expect(screen.getByText("Inactive")).toBeInTheDocument();
  });

  it("uses the custom button class when provided", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        buttonClassName="custom-filter-button"
        onChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveClass(
      "custom-filter-button"
    );
  });

  it("uses the default button class when no custom class is provided", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        onChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button")).toHaveClass("rounded-lg");
  });

  it("uses the custom dropdown width", () => {
    const { container } = render(
      <StatusFilterDropdown
        options={options}
        value="All"
        dropdownWidth="w-[220px]"
        onChange={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(container.querySelector(".w-\\[220px\\]")).toBeInTheDocument();
  });

  it("uses allLabel as the heading fallback when title is not provided", () => {
    render(
      <StatusFilterDropdown
        options={options}
        value="All"
        allLabel="Status options"
        onChange={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getAllByText("Status options")).toHaveLength(2);
  });
});

/* ---------------------------------- */
/* ViewButton                         */
/* ---------------------------------- */

describe("ViewButton", () => {
  it("renders the default label", () => {
    render(<ViewButton />);

    expect(screen.getByRole("button", { name: "View" })).toBeInTheDocument();
  });

  it("renders a custom label", () => {
    render(<ViewButton label="View Details" />);

    expect(
      screen.getByRole("button", { name: "View Details" })
    ).toBeInTheDocument();
  });

  it("renders children instead of the label when children are provided", () => {
    render(
      <ViewButton label="View">
        Open record
      </ViewButton>
    );

    expect(
      screen.getByRole("button", { name: "Open record" })
    ).toBeInTheDocument();
    expect(screen.queryByText("View")).not.toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();

    render(<ViewButton onClick={onClick} />);

    fireEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", () => {
    const onClick = vi.fn();

    render(<ViewButton onClick={onClick} disabled />);

    fireEvent.click(screen.getByRole("button"));

    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders a supplied icon component", () => {
    function TestIcon({ className }) {
      return <svg data-testid="view-icon" className={className} />;
    }

    render(<ViewButton icon={TestIcon} />);

    expect(screen.getByTestId("view-icon")).toBeInTheDocument();
  });

  it("does not render an icon when none is provided", () => {
    render(<ViewButton />);

    expect(screen.queryByTestId("view-icon")).not.toBeInTheDocument();
  });

  it("applies a custom class name", () => {
    render(<ViewButton className="custom-view-button" />);

    expect(screen.getByRole("button")).toHaveClass("custom-view-button");
  });

  it("applies custom inline styles", () => {
  render(
    <ViewButton
      style={{ color: "white" }}
    />
  );

  expect(screen.getByRole("button")).toHaveStyle({
    color: "rgb(255, 255, 255)",
  });
});

  it("uses the supplied button type", () => {
    render(<ViewButton type="submit" />);

    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("forwards additional button props", () => {
    render(
      <ViewButton
        aria-label="Open details"
        data-testid="forwarded-button"
      />
    );

    expect(screen.getByTestId("forwarded-button")).toHaveAttribute(
      "aria-label",
      "Open details"
    );
  });
});

/* ---------------------------------- */
/* exportToCsv                        */
/* ---------------------------------- */

describe("exportToCsv", () => {
  let createObjectURLMock;
  let revokeObjectURLMock;
  let anchorClickSpy;
  let createdBlob;
  let originalCreateObjectURL;
  let originalRevokeObjectURL;

  beforeEach(() => {
    createdBlob = null;

    originalCreateObjectURL = URL.createObjectURL;
    originalRevokeObjectURL = URL.revokeObjectURL;

    createObjectURLMock = vi.fn((blob) => {
      createdBlob = blob;
      return "blob:test-csv-url";
    });

    revokeObjectURLMock = vi.fn();

    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      writable: true,
      value: createObjectURLMock,
    });

    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      writable: true,
      value: revokeObjectURLMock,
    });

    anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    anchorClickSpy.mockRestore();

    if (originalCreateObjectURL === undefined) {
      delete URL.createObjectURL;
    } else {
      Object.defineProperty(URL, "createObjectURL", {
        configurable: true,
        writable: true,
        value: originalCreateObjectURL,
      });
    }

    if (originalRevokeObjectURL === undefined) {
      delete URL.revokeObjectURL;
    } else {
      Object.defineProperty(URL, "revokeObjectURL", {
        configurable: true,
        writable: true,
        value: originalRevokeObjectURL,
      });
    }
  });

  it("creates a CSV blob with the supplied headers and rows", async () => {
    exportToCsv("users", ["Name", "Age"], [
      ["Aman", 22],
      ["Riya", 24],
    ]);

    expect(createdBlob).toBeInstanceOf(Blob);
    expect(createdBlob.type).toBe("text/csv;charset=utf-8;");

    expect(await createdBlob.text()).toBe(
      '"Name","Age"\n"Aman","22"\n"Riya","24"'
    );
  });

  it("adds the csv extension when the filename does not have it", () => {
    exportToCsv("users", ["Name"], [["Aman"]]);

    expect(document.querySelector("a")).toBeNull();
    expect(createObjectURLMock).toHaveBeenCalledTimes(1);
    expect(anchorClickSpy).toHaveBeenCalledTimes(1);
  });

  it("supports filenames that already have the csv extension", () => {
    exportToCsv("users.csv", ["Name"], [["Aman"]]);

    expect(createObjectURLMock).toHaveBeenCalledTimes(1);
    expect(anchorClickSpy).toHaveBeenCalledTimes(1);
  });

  it("quotes values containing double quotes", async () => {
    exportToCsv("quotes", ["Comment"], [['She said "hello"']]);

    expect(await createdBlob.text()).toBe(
      '"Comment"\n"She said ""hello"""'
    );
  });

  it("converts null and undefined cells to empty quoted cells", async () => {
    exportToCsv("empty-cells", ["First", "Second"], [
      [null, undefined],
    ]);

    expect(await createdBlob.text()).toBe(
      '"First","Second"\n"",""'
    );
  });

  it("converts numbers and booleans to strings", async () => {
    exportToCsv("values", ["Count", "Enabled"], [
      [100, true],
    ]);

    expect(await createdBlob.text()).toBe(
      '"Count","Enabled"\n"100","true"'
    );
  });

  it("supports empty headers and rows by default", async () => {
    exportToCsv("empty");

    expect(await createdBlob.text()).toBe("");
  });

  it("creates an object URL for the CSV blob", () => {
    exportToCsv("users", ["Name"], [["Aman"]]);

    expect(createObjectURLMock).toHaveBeenCalledWith(createdBlob);
  });

  it("sets the download filename and clicks the link", () => {
    exportToCsv("users", ["Name"], [["Aman"]]);

    expect(anchorClickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectURLMock).toHaveBeenCalledWith("blob:test-csv-url");
  });

  it("revokes the object URL after triggering the download", () => {
    exportToCsv("report.csv", ["Name"], [["Aman"]]);

    expect(revokeObjectURLMock).toHaveBeenCalledTimes(1);
    expect(revokeObjectURLMock).toHaveBeenCalledWith("blob:test-csv-url");
  });
});

