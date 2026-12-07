import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  DashboardIcon,
  StatusBadge,
  SectionHeader,
  KpiCard,
  ProgressBar,
  DashboardCard,
  DashboardDataTable,
  DistributionCard,
  ActionQueueCard,
} from "../DashboardPrimitives";

describe("DashboardIcon", () => {
  it("renders an icon for a known name with the given tone", () => {
    const { container } = render(<DashboardIcon name="users" tone="emerald" />);

    expect(container.querySelector("svg")).toBeTruthy();
    expect(container.firstChild.className).toContain("bg-emerald-50");
  });

  it("falls back to the default icon and blue tone for unknown values", () => {
    const { container } = render(
      <DashboardIcon name="does-not-exist" tone="nope" className="extra-class" />
    );

    expect(container.querySelector("svg")).toBeTruthy();
    expect(container.firstChild.className).toContain("bg-blue-50");
    expect(container.firstChild.className).toContain("extra-class");
  });
});

describe("StatusBadge", () => {
  it("renders a plain string label with the default emerald tone", () => {
    render(<StatusBadge label="Active" />);

    expect(screen.getByText("Active").className).toContain("bg-emerald-50");
  });

  it("uses the tone prop for string labels", () => {
    render(<StatusBadge label="Warning" tone="amber" />);

    expect(screen.getByText("Warning").className).toContain("bg-amber-50");
  });

  it("reads label and tone from an object label", () => {
    render(<StatusBadge label={{ label: "Blocked", tone: "rose" }} />);

    expect(screen.getByText("Blocked").className).toContain("bg-rose-50");
  });

  it("falls back to the tone prop when the object label has no tone", () => {
    render(<StatusBadge label={{ label: "Info" }} tone="blue" />);

    expect(screen.getByText("Info").className).toContain("bg-blue-50");
  });

  it("uses the slate style for an unknown tone", () => {
    render(<StatusBadge label="Other" tone="unknown" />);

    expect(screen.getByText("Other").className).toContain("bg-slate-100");
  });

  it("renders nothing when there is no label text", () => {
    const { container: empty } = render(<StatusBadge label="" />);
    const { container: nullObj } = render(<StatusBadge label={null} />);
    const { container: noText } = render(<StatusBadge label={{ tone: "blue" }} />);

    expect(empty.firstChild).toBeNull();
    expect(nullObj.firstChild).toBeNull();
    expect(noText.firstChild).toBeNull();
  });
});

describe("SectionHeader", () => {
  it("renders id, title and subtitle", () => {
    const { container } = render(
      <SectionHeader id="sec-test" title="My Section" subtitle="My subtitle" />
    );

    expect(container.querySelector("#sec-test")).toBeTruthy();
    expect(screen.getByText("My Section")).toBeTruthy();
    expect(screen.getByText("My subtitle")).toBeTruthy();
  });

  it("renders without a subtitle or right content", () => {
    const { container } = render(<SectionHeader title="Only Title" />);

    expect(screen.getByText("Only Title")).toBeTruthy();
    expect(container.querySelector("p")).toBeNull();
    expect(container.querySelector("span")).toBeNull();
    expect(container.querySelector("button")).toBeNull();
  });

  it("colors the right text by tone", () => {
    const tones = [
      ["slate", "text-slate-400"],
      ["emerald", "text-emerald-600"],
      ["amber", "text-amber-600"],
      ["blue", "text-[#1565D8]"],
    ];

    tones.forEach(([tone, expectedClass]) => {
      const { unmount } = render(
        <SectionHeader title="T" rightText={`Right ${tone}`} rightTone={tone} />
      );
      expect(screen.getByText(`Right ${tone}`).className).toContain(expectedClass);
      unmount();
    });
  });

  it("renders an action button that calls onClick and wins over rightText", () => {
    const onClick = vi.fn();
    render(
      <SectionHeader
        title="T"
        rightText="Ignored text"
        rightAction={{ label: "View all", onClick }}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /View all/ }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Ignored text")).toBeNull();
  });
});

describe("KpiCard", () => {
  it("renders the label-first layout by default", () => {
    render(<KpiCard label="Total Users" value="1,200" subtext="+5% this week" />);

    expect(screen.getByText("Total Users")).toBeTruthy();
    expect(screen.getByText("1,200")).toBeTruthy();
    expect(screen.getByText("+5% this week")).toBeTruthy();
    expect(screen.getByTitle("Total Users")).toBeTruthy();
    expect(screen.getByTitle("+5% this week")).toBeTruthy();
  });

  it("shows the badge next to the label when there is no icon", () => {
    render(
      <KpiCard label="Pending" value="9" badge={{ label: "New", tone: "amber" }} />
    );

    expect(screen.getByText("New").className).toContain("bg-amber-50");
  });

  it("shows the badge only once when an icon is present", () => {
    const { container } = render(
      <KpiCard
        icon="users"
        label="Users"
        value="5"
        badge={{ label: "Live", tone: "blue" }}
      />
    );

    expect(screen.getAllByText("Live")).toHaveLength(1);
    expect(container.querySelector("svg")).toBeTruthy();
  });

  it("applies the subtext tone and falls back to slate for unknown tones", () => {
    const { rerender } = render(
      <KpiCard label="A" value="1" subtext="Good" subtextTone="emerald" />
    );
    expect(screen.getByText("Good").className).toContain("text-emerald-600");

    rerender(<KpiCard label="A" value="1" subtext="Good" subtextTone="unknown" />);
    expect(screen.getByText("Good").className).toContain("text-slate-400");
  });

  it("renders the value-first layout with icon, badge, subtext and footer", () => {
    const { container } = render(
      <KpiCard
        valueFirst
        icon="building"
        iconTone="purple"
        badge={{ label: "Verified", tone: "emerald" }}
        label="Companies"
        value="340"
        subtext="12 new"
        subtextTone="blue"
        footer="Updated today"
      />
    );

    expect(screen.getByText("340")).toBeTruthy();
    expect(screen.getByText("Companies")).toBeTruthy();
    expect(screen.getByText("12 new").className).toContain("text-blue-600");
    expect(screen.getByText("Updated today")).toBeTruthy();
    expect(screen.getByText("Verified")).toBeTruthy();
    expect(container.querySelector("svg")).toBeTruthy();
  });

  it("renders the value-first layout with only a badge in the header", () => {
    render(
      <KpiCard
        valueFirst
        label="Jobs"
        value="77"
        badge={{ label: "Hot", tone: "rose" }}
      />
    );

    expect(screen.getByText("Hot")).toBeTruthy();
    expect(screen.getByText("77")).toBeTruthy();
  });

  it("renders the value-first layout without optional parts", () => {
    const { container } = render(<KpiCard valueFirst label="Plain" value="1" />);

    expect(screen.getByText("Plain")).toBeTruthy();
    expect(container.querySelector("p")).toBeNull();
  });

  it("supports compact mode in both layouts", () => {
    const { rerender } = render(
      <KpiCard compact icon="users" label="Compact" value="1" subtext="s" />
    );
    expect(screen.getByText("Compact")).toBeTruthy();

    rerender(
      <KpiCard
        compact
        valueFirst
        icon="users"
        label="Compact VF"
        value="2"
        subtext="s"
        footer="f"
      />
    );
    expect(screen.getByText("Compact VF")).toBeTruthy();
  });
});

describe("ProgressBar", () => {
  const getFill = (container) => container.firstChild.firstChild;

  it("sets the fill width and color", () => {
    const { container } = render(<ProgressBar percent={40} color="#ff0000" />);

    expect(getFill(container).style.width).toBe("40%");
    expect(getFill(container).style.backgroundColor).toBe("rgb(255, 0, 0)");
  });

  it("clamps values below 0 and above 100", () => {
    const { container: low } = render(<ProgressBar percent={-20} />);
    const { container: high } = render(<ProgressBar percent={250} />);

    expect(getFill(low).style.width).toBe("0%");
    expect(getFill(high).style.width).toBe("100%");
  });

  it("treats a non-numeric percent as 0 and applies a custom height", () => {
    const { container } = render(<ProgressBar percent="abc" height="h-1.5" />);

    expect(getFill(container).style.width).toBe("0%");
    expect(container.firstChild.className).toContain("h-1.5");
  });

  it("defaults to 0%", () => {
    const { container } = render(<ProgressBar />);

    expect(getFill(container).style.width).toBe("0%");
  });
});

describe("DashboardCard", () => {
  it("renders title, subtitle, action, children, footnote and class name", () => {
    const { container } = render(
      <DashboardCard
        title="Card Title"
        subtitle="Card subtitle"
        action={<button type="button">Do it</button>}
        footnote="Footnote text"
        className="custom-card"
      >
        <div>Card body</div>
      </DashboardCard>
    );

    expect(screen.getByText("Card Title")).toBeTruthy();
    expect(screen.getByText("Card subtitle")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Do it" })).toBeTruthy();
    expect(screen.getByText("Card body")).toBeTruthy();
    expect(screen.getByText("Footnote text")).toBeTruthy();
    expect(container.firstChild.className).toContain("custom-card");
  });

  it("renders the header with only an action", () => {
    render(
      <DashboardCard action={<span>Only action</span>}>
        <div>Body</div>
      </DashboardCard>
    );

    expect(screen.getByText("Only action")).toBeTruthy();
    expect(screen.queryByRole("heading")).toBeNull();
  });

  it("renders no header when there is no title or action", () => {
    const { container } = render(
      <DashboardCard>
        <div>Just body</div>
      </DashboardCard>
    );

    expect(screen.getByText("Just body")).toBeTruthy();
    expect(container.querySelector("h3")).toBeNull();
  });

  it("renders summary metrics with default and custom value classes", () => {
    render(
      <DashboardCard
        title="Metrics"
        summaryMetrics={[
          { label: "Open", value: "10" },
          { label: "Closed", value: "20", valueClassName: "text-teal-600" },
        ]}
      />
    );

    expect(screen.getByText("Open")).toBeTruthy();
    expect(screen.getByText("10").className).toContain("text-slate-800");
    expect(screen.getByText("20").className).toContain("text-teal-600");
  });

  it("does not render the summary grid for an empty metrics list", () => {
    const { container } = render(
      <DashboardCard title="Empty" summaryMetrics={[]} />
    );

    expect(container.querySelector(".grid")).toBeNull();
  });
});

describe("DashboardDataTable", () => {
  const columns = [
    { key: "name", label: "Name" },
    { key: "count", label: "Count", cellClassName: "font-bold", headerClassName: "text-right" },
    { key: "extra", label: "Extra", render: (row, idx) => `${row.name}-${idx}` },
  ];
  const rows = [
    { id: "a", name: "Alpha", count: 1 },
    { id: "b", name: "Beta", count: 2 },
  ];

  it("renders headers, cell values and custom render output", () => {
    render(<DashboardDataTable columns={columns} rows={rows} />);

    expect(screen.getByText("Name")).toBeTruthy();
    expect(screen.getByText("Count")).toBeTruthy();
    expect(screen.getByText("Alpha")).toBeTruthy();
    expect(screen.getByText("Beta")).toBeTruthy();
    expect(screen.getByText("Alpha-0")).toBeTruthy();
    expect(screen.getByText("Beta-1")).toBeTruthy();
    expect(screen.getByText("1").className).toContain("font-bold");
    expect(screen.getByText("Name").className).toContain("pr-4");
    expect(screen.getByText("Count").className).toContain("px-3.5");
    expect(screen.getByText("Count").className).toContain("text-right");
    expect(screen.getByText("Extra").className).toContain("pl-4");
  });

  it("uses the rowKey function when provided", () => {
    const rowKey = vi.fn((row) => row.id);
    render(<DashboardDataTable columns={columns} rows={rows} rowKey={rowKey} />);

    expect(rowKey).toHaveBeenCalledTimes(2);
    expect(rowKey).toHaveBeenCalledWith(rows[0], 0);
  });

  it("works with columns that have no key", () => {
    render(
      <DashboardDataTable
        columns={[{ label: "Only", render: () => "rendered" }]}
        rows={[{}]}
        minWidthClass="min-w-[600px]"
      />
    );

    expect(screen.getByText("Only")).toBeTruthy();
    expect(screen.getByText("rendered")).toBeTruthy();
    expect(screen.getByRole("table").className).toContain("min-w-[600px]");
  });

  it("renders an empty table with default props", () => {
    const { container } = render(<DashboardDataTable />);

    expect(container.querySelector("tbody").children).toHaveLength(0);
  });
});

describe("DistributionCard", () => {
  it("renders a row with a progress bar for each item", () => {
    const { container } = render(
      <DistributionCard
        title="Distribution"
        subtitle="By status"
        items={[
          { label: "Open", count: 12, percent: 60, color: "#111111" },
          { label: "Closed", count: 8, percent: 40, color: "#222222" },
        ]}
      />
    );

    expect(screen.getByText("Distribution")).toBeTruthy();
    expect(screen.getByText("By status")).toBeTruthy();
    expect(screen.getByText("Open")).toBeTruthy();
    expect(screen.getByText("12")).toBeTruthy();
    expect(screen.getByText("Closed")).toBeTruthy();
    expect(screen.getByText("8")).toBeTruthy();
    expect(container.querySelectorAll("[style*='width']")).toHaveLength(2);
  });

  it("renders without items", () => {
    render(<DistributionCard title="Empty distribution" />);

    expect(screen.getByText("Empty distribution")).toBeTruthy();
  });
});

describe("ActionQueueCard", () => {
  const items = [
    { title: "Approve jobs", subtitle: "Waiting", count: 5, icon: "briefcase", tone: "amber", path: "/jobs" },
    { title: "Review refunds", subtitle: "Pending", count: 2, icon: "receipt", tone: "rose", path: "/refunds" },
  ];

  it("renders each queue item with its count", () => {
    render(<ActionQueueCard title="Actions" items={items} />);

    expect(screen.getByText("Actions")).toBeTruthy();
    expect(screen.getByText("Approve jobs")).toBeTruthy();
    expect(screen.getByText("Waiting")).toBeTruthy();
    expect(screen.getByText("5")).toBeTruthy();
    expect(screen.getByText("Review refunds")).toBeTruthy();
  });

  it("calls onSelect with the item path when clicked", () => {
    const onSelect = vi.fn();
    render(<ActionQueueCard title="Actions" items={items} onSelect={onSelect} />);

    fireEvent.click(screen.getByText("Review refunds"));

    expect(onSelect).toHaveBeenCalledWith("/refunds");
  });

  it("does not crash when clicked without an onSelect handler", () => {
    render(<ActionQueueCard title="Actions" items={items} />);

    fireEvent.click(screen.getByText("Approve jobs"));

    expect(screen.getByText("Approve jobs")).toBeTruthy();
  });

  it("renders without items", () => {
    render(<ActionQueueCard title="No actions" />);

    expect(screen.getByText("No actions")).toBeTruthy();
  });
});