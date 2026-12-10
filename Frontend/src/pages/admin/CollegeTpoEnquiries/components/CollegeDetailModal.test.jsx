import { render, screen, fireEvent, act } from "@testing-library/react";
import { vi, test, expect, afterEach } from "vitest";
import CollegeDetailModal from "./CollegeDetailModal";

const enquiry = {
  id: 7,
  collegeName: "AKGEC",
  city: "Ghaziabad",
  state: "Uttar Pradesh",
  status: "New",
  notes: "",
  placementStrength: 120,
  internshipStrength: 40,
  collegeEmail: "c@akgec.ac.in",
  collegeContact: "9876543210",
  tpoName: "Mr Sharma",
  tpoEmail: "t@akgec.ac.in",
  tpoContact: "9876543211",
  coordinatorName: "Ms Rao",
  coordinatorEmail: "co@akgec.ac.in",
  coordinatorContact: "9876543212",
  courses: ["B.Tech"],
  requirements: ["Internship"],
  additionalRequirements: "None",
  createdAt: "2026-11-01T10:00:00Z",
};

const setup = (overrides = {}) => {
  const props = {
    isOpen: true,
    onClose: vi.fn(),
    enquiry,
    onUpdateStatus: vi.fn(),
    ...overrides,
  };
  return { props, ...render(<CollegeDetailModal {...props} />) };
};

afterEach(() => vi.useRealTimers());

test("renders nothing when closed", () => {
  const { container } = setup({ isOpen: false });
  expect(container).toBeEmptyDOMElement();
});

test("renders nothing without an enquiry", () => {
  const { container } = setup({ enquiry: null });
  expect(container).toBeEmptyDOMElement();
});

test("shows college details", () => {
  setup();
  expect(screen.getAllByText("AKGEC").length).toBeGreaterThan(0);
  expect(screen.getAllByText("120 Students").length).toBeGreaterThan(0);
});

test("close button calls onClose", () => {
  const { props } = setup();
  fireEvent.click(screen.getAllByRole("button", { name: "Close" })[0]);
  expect(props.onClose).toHaveBeenCalled();
});

test("clicking the backdrop calls onClose", () => {
  const { props, container } = setup();
  fireEvent.click(container.querySelector(".cursor-default"));
  expect(props.onClose).toHaveBeenCalled();
});

test.each(["New", "In Progress", "Contacted", "Other"])(
  "renders with status %s",
  (status) => {
    setup({ enquiry: { ...enquiry, status } });
    expect(screen.getAllByText("AKGEC").length).toBeGreaterThan(0);
  }
);

test("resets when a different enquiry is passed", () => {
  const { props, rerender } = setup();
  rerender(
    <CollegeDetailModal
      {...props}
      enquiry={{ ...enquiry, id: 8, collegeName: "IIT" }}
    />
  );
  expect(screen.getAllByText("IIT").length).toBeGreaterThan(0);
});

test("save calls onUpdateStatus, then closes after successful save", async () => {
  vi.useFakeTimers();
  const { props } = setup();

  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /save/i }));
    await Promise.resolve();
  });

  expect(props.onUpdateStatus).toHaveBeenCalledWith(7, "New", "");
  expect(screen.getByText("Saved successfully!")).toBeInTheDocument();
  act(() => vi.advanceTimersByTime(600));
  expect(props.onClose).toHaveBeenCalled();
});

test("shows an error and stays open when saving fails", async () => {
  const onUpdateStatus = vi.fn().mockRejectedValue(new Error("Database unavailable"));
  const { props } = setup({ onUpdateStatus });

  fireEvent.click(screen.getByRole("button", { name: /save/i }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Database unavailable");
  expect(props.onClose).not.toHaveBeenCalled();
});

test("does not close when onUpdateStatus is missing", async () => {
  const { props } = setup({ onUpdateStatus: undefined });
  fireEvent.click(screen.getByRole("button", { name: /save/i }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Status updates are unavailable");
  expect(props.onClose).not.toHaveBeenCalled();
});