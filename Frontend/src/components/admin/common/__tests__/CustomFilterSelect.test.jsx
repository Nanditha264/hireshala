import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CustomFilterSelect from "../CustomFilterSelect";

describe("CustomFilterSelect Component", () => {
  const options = ["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Chennai", "Kolkata"];

  it("renders trigger button with placeholder or allLabel", () => {
    render(
      <CustomFilterSelect
        label="City"
        value="All locations"
        allLabel="All locations"
        options={options}
      />
    );
    expect(screen.getByText("City")).toBeInTheDocument();
    expect(screen.getByText("All locations")).toBeInTheDocument();
  });

  it("opens dropdown and lists options when clicked", () => {
    render(
      <CustomFilterSelect
        label="City"
        value="All locations"
        allLabel="All locations"
        options={options}
      />
    );
    const trigger = screen.getByRole("button", { name: /All locations/i });
    fireEvent.click(trigger);

    expect(screen.getByPlaceholderText("Search options...")).toBeInTheDocument();
    expect(screen.getByText("Mumbai")).toBeInTheDocument();
    expect(screen.getByText("Delhi")).toBeInTheDocument();
  });

  it("selects an option on click and calls onChange", () => {
    const onChange = vi.fn();
    render(
      <CustomFilterSelect
        label="City"
        value="All locations"
        allLabel="All locations"
        options={options}
        onChange={onChange}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /All locations/i }));
    fireEvent.click(screen.getByText("Mumbai"));

    expect(onChange).toHaveBeenCalledWith("Mumbai");
  });

  it("supports object options { label, value }", () => {
    const objOptions = [
      { label: "Active Status", value: "active" },
      { label: "Inactive Status", value: "inactive" },
    ];
    const onChange = vi.fn();
    render(
      <CustomFilterSelect
        label="Status"
        value="active"
        allLabel="All Statuses"
        allValue="all"
        options={objOptions}
        onChange={onChange}
      />
    );
    expect(screen.getByText("Active Status")).toBeInTheDocument();
  });

  it("clears selection using inline clear button", () => {
    const onChange = vi.fn();
    render(
      <CustomFilterSelect
        label="City"
        value="Mumbai"
        allLabel="All locations"
        allValue="All locations"
        options={options}
        onChange={onChange}
      />
    );
    const clearBtn = screen.getByTitle("Clear selection");
    fireEvent.click(clearBtn);

    expect(onChange).toHaveBeenCalledWith("All locations");
  });
});

