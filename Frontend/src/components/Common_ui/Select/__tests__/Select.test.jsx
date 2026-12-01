import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { Briefcase } from "lucide-react";

import Select from "../Select";
import MultiSelect from "../MultiSelect";
import {
  normalizeSelectOptions,
  filterSelectOptions,
  resolveErrorMessage,
} from "../selectUtils";

describe("selectUtils", () => {
  it("normalizes mixed option types and handles non-arrays", () => {
    expect(normalizeSelectOptions(null)).toEqual([]);
    expect(
      normalizeSelectOptions([
        "Alpha",
        { label: "Beta", value: "beta" },
        { name: "Gamma", id: 3 },
        { value: 42 },
        null,
      ])
    ).toEqual([
      { label: "Alpha", value: "Alpha" },
      { label: "Beta", value: "beta" },
      { label: "Gamma", value: "3" },
      { label: "42", value: "42" },
      { label: "", value: "" },
    ]);
  });

  it("filters options case-insensitively and resolves errors", () => {
    const opts = [
      { label: "Madhya Pradesh", value: "mp" },
      { label: "Maharashtra", value: "mh" },
    ];
    expect(filterSelectOptions(opts, "   ")).toEqual(opts);
    expect(filterSelectOptions(opts, "maha")).toEqual([
      { label: "Maharashtra", value: "mh" },
    ]);

    expect(resolveErrorMessage("")).toBe("");
    expect(resolveErrorMessage("Required field")).toBe("Required field");
    expect(resolveErrorMessage({ message: "State is required" })).toBe(
      "State is required"
    );
    expect(resolveErrorMessage({})).toBe("");
  });
});

describe("Select", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders label, innerLabel, icon, placeholder, and string/object errors", () => {
    const { rerender } = render(
      <Select
        label="State"
        required
        innerLabel="Location"
        icon={Briefcase}
        placeholder="Select State"
        options={["Delhi", { label: "Karnataka", value: "KA" }]}
        value=""
        onChange={vi.fn()}
        error="Please select a state"
      />
    );

    expect(screen.getByText("State")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("Select State")).toBeInTheDocument();
    expect(screen.getByText("Please select a state")).toBeInTheDocument();

    rerender(
      <Select
        label="State"
        size="sm"
        labelClassName="custom-label"
        options={[{ label: "Karnataka", value: "KA" }]}
        value="KA"
        onChange={vi.fn()}
        error={{ message: "Invalid state" }}
      />
    );

    expect(screen.getByText("Karnataka")).toBeInTheDocument();
    expect(screen.getByText("Invalid state")).toBeInTheDocument();
  });

  it("opens dropdown, selects an option, and closes on outside click", () => {
    const onChange = vi.fn();

    render(
      <div>
        <button type="button">Outside</button>
        <Select
          label="Role"
          options={["Frontend", "Backend"]}
          value=""
          onChange={onChange}
        />
      </div>
    );

    const trigger = screen.getByRole("button", { name: "Role" });
    fireEvent.click(trigger);

    expect(screen.getByRole("listbox")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("option", { name: "Backend" }));
    expect(onChange).toHaveBeenCalledWith("Backend");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("supports search, Enter selection, creatable options, and empty state", () => {
    const onChange = vi.fn();
    const manyOptions = Array.from({ length: 8 }, (_, idx) => `Option ${idx + 1}`);

    const { rerender } = render(
      <Select
        label="Course"
        options={manyOptions}
        value=""
        onChange={onChange}
        creatable
        creatableText="Add"
        searchPlaceholder="Find course..."
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Course" }));
    const searchInput = screen.getByPlaceholderText("Find course...");

    fireEvent.change(searchInput, { target: { value: "Option 3" } });
    fireEvent.keyDown(searchInput, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("Option 3");

    // Reopen and type custom value that has no match
    fireEvent.click(screen.getByRole("button", { name: "Course" }));
    const reopenedInput = screen.getByPlaceholderText("Find course...");
    fireEvent.change(reopenedInput, { target: { value: "Custom Degree" } });

    const customOption = screen.getByRole("option", { name: /add/i });
    expect(customOption).toHaveAttribute("aria-selected", "false");
    fireEvent.click(customOption);
    expect(onChange).toHaveBeenCalledWith("Custom Degree");

    // Enter creates custom value directly when no matches exist
    fireEvent.click(screen.getByRole("button", { name: "Course" }));
    const thirdInput = screen.getByPlaceholderText("Find course...");
    fireEvent.change(thirdInput, { target: { value: "Another Custom" } });
    fireEvent.keyDown(thirdInput, { key: "ArrowDown" });
    fireEvent.keyDown(thirdInput, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("Another Custom");

    // Non-creatable empty state and creatable value display
    rerender(
      <Select
        label="Course"
        options={["BTech", "MCA"]}
        value="MCA Custom"
        onChange={onChange}
        searchable
        creatable
      />
    );
    expect(screen.getByText("MCA Custom")).toBeInTheDocument();

    rerender(
      <Select
        label="Course"
        options={["BTech", "MCA"]}
        value=""
        onChange={onChange}
        searchable
        creatable={false}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "Course" }));
    fireEvent.change(screen.getByPlaceholderText("Search options..."), {
      target: { value: "NoMatch" },
    });
    expect(screen.getByText("No matching options found")).toBeInTheDocument();
  });

  it("handles disabled state and top/bottom/auto dropdown positioning", () => {
    const onChange = vi.fn();
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 500,
    });

    const { rerender } = render(
      <Select
        label="City"
        options={["Indore", "Bhopal"]}
        value="Indore"
        onChange={onChange}
        disabled
      />
    );

    const disabledTrigger = screen.getByRole("button", { name: "City" });
    expect(disabledTrigger).toBeDisabled();
    fireEvent.click(disabledTrigger);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    rerender(
      <Select
        label="City"
        options={["Indore", "Bhopal"]}
        value="Indore"
        onChange={onChange}
        dropdownPosition="top"
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "City" }));
    expect(screen.getByRole("listbox").className).toContain("bottom-full");

    // Toggle closed
    fireEvent.click(screen.getByRole("button", { name: "City" }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    rerender(
      <Select
        label="City"
        options={["Indore", "Bhopal"]}
        value="Indore"
        onChange={onChange}
        dropdownPosition="bottom"
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "City" }));
    expect(screen.getByRole("listbox").className).toContain("top-full");
    fireEvent.click(screen.getByRole("button", { name: "City" }));

    rerender(
      <Select
        label="City"
        options={["Indore", "Bhopal"]}
        value="Indore"
        onChange={onChange}
        dropdownPosition="auto"
      />
    );
    const triggerWrapper = screen
      .getByRole("button", { name: "City" })
      .closest(".flex.flex-col");
    vi.spyOn(triggerWrapper, "getBoundingClientRect").mockReturnValue({
      top: 300,
      bottom: 420,
      left: 0,
      right: 200,
      width: 200,
      height: 40,
    });
    fireEvent.click(screen.getByRole("button", { name: "City" }));
    expect(screen.getByRole("listbox").className).toContain("bottom-full");
  });
});

describe("MultiSelect", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders selected tags, toggles options, searches, and removes tags", () => {
    const onToggle = vi.fn();

    const { rerender } = render(
      <div>
        <button type="button">Outside</button>
        <MultiSelect
          label="Skills"
          required
          options={[
            { label: "React", value: "react" },
            { label: "Node", value: "node" },
          ]}
          selectedValues={["react"]}
          onToggle={onToggle}
          searchable
          error="Select at least 2 skills"
        />
      </div>
    );

    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("Select at least 2 skills")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Remove React" }));
    expect(onToggle).toHaveBeenCalledWith("react");

    const combobox = screen.getByRole("combobox");
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("option", { name: "Node" }));
    expect(onToggle).toHaveBeenCalledWith("node");

    fireEvent.change(screen.getByPlaceholderText("Search options..."), {
      target: { value: "Unknown" },
    });
    expect(screen.getByText("No matching options found")).toBeInTheDocument();

    fireEvent.keyDown(combobox, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.keyDown(combobox, { key: " " });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    rerender(
      <MultiSelect
        label="Skills"
        options={["React"]}
        selectedValues={[]}
        onToggle={onToggle}
        disabled
      />
    );
    expect(screen.getByText("Select options")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});
