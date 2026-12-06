import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import EditPricingModal from "../components/EditPricingModal";
import PricingCard from "../components/PricingCard";
import { initialPricingData } from "../data/pricingControlsData";

const internship = (over = {}) => ({
  id: "internshipProgram",
  title: "Internship Program",
  subtitle: "Program fee and selection timeline.",
  iconType: "internship",
  section: "candidate",
  isAvailable: true,
  programAmount: 50000,
  selectionTimeline: 30,
  programName: "Internship Program",
  description: "Eight weeks of live projects.",
  profiles: [
    { profileName: "Cyber Security", locationAndWorkmode: "Remote | Pan India", description: "Hands-on SOC work." },
  ],
  ...over,
});

// The editor gives every card an id of its own; that id is never part of what is saved.
const withoutIds = (profiles) =>
  profiles.map((profile) => {
    const copy = { ...profile };
    delete copy.uid;
    return copy;
  });

const renderEditor = (section = internship()) => {
  const onSave = vi.fn().mockResolvedValue();
  render(<EditPricingModal section={section} isOpen onClose={vi.fn()} onSave={onSave} />);
  return onSave;
};

describe("Internship Program profiles editor", () => {
  afterEach(cleanup);

  it("starts with no profiles in the default section", () => {
    expect(initialPricingData.internshipProgram.profiles).toEqual([]);
  });

  it("shows the profiles the admin already saved", () => {
    renderEditor();

    expect(screen.getByLabelText("Profile Name")).toHaveValue("Cyber Security");
    expect(screen.getByLabelText(/location & workmode/i)).toHaveValue("Remote | Pan India");
    expect(screen.getByLabelText("Description")).toHaveValue("Hands-on SOC work.");
    expect(screen.getByText("PROFILE #1")).toBeInTheDocument();
  });

  it("talks about students enrolling, with internship examples", () => {
    renderEditor();

    expect(screen.getByText(/students pick one of these when they enroll/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText("e.g. Full-Stack Web Development")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("e.g. Remote / Hybrid | Pan India")).toBeInTheDocument();
    expect(screen.getByText(/add the internship profiles students choose from/i)).toBeInTheDocument();
  });

  it("adds a profile, fills it in and saves it with the others", async () => {
    const onSave = renderEditor();

    fireEvent.click(screen.getByRole("button", { name: /add profile/i }));
    const names = screen.getAllByLabelText("Profile Name");
    const places = screen.getAllByLabelText(/location & workmode/i);
    const descriptions = screen.getAllByLabelText("Description");
    expect(names).toHaveLength(2);

    fireEvent.change(names[1], { target: { value: "Cloud Engineering" } });
    fireEvent.change(places[1], { target: { value: "Hybrid | Pune" } });
    fireEvent.change(descriptions[1], { target: { value: "Run cloud platforms." } });
    fireEvent.click(screen.getByRole("button", { name: /^save$/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
    expect(withoutIds(onSave.mock.calls[0][0].profiles)).toEqual([
      { profileName: "Cyber Security", locationAndWorkmode: "Remote | Pan India", description: "Hands-on SOC work." },
      { profileName: "Cloud Engineering", locationAndWorkmode: "Hybrid | Pune", description: "Run cloud platforms." },
    ]);
  });

  it("removes a profile", async () => {
    const onSave = renderEditor(
      internship({
        profiles: [
          { profileName: "One", locationAndWorkmode: "" },
          { profileName: "Two", locationAndWorkmode: "" },
        ],
      })
    );

    fireEvent.click(screen.getAllByRole("button", { name: /remove/i })[0]);
    fireEvent.click(screen.getByRole("button", { name: /^save$/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalled());
    expect(withoutIds(onSave.mock.calls[0][0].profiles)).toEqual([{ profileName: "Two", locationAndWorkmode: "" }]);
  });

  it("says so when there are no profiles yet", () => {
    renderEditor(internship({ profiles: [] }));

    expect(screen.getByText(/no profiles yet/i)).toBeInTheDocument();
  });

  it("keeps its own fee and timeline fields, and no Launchpad-only ones", () => {
    renderEditor();

    expect(screen.getByText(/^program amount/i)).toBeInTheDocument();
    expect(screen.getByText("Selection timeline")).toBeInTheDocument();
    expect(screen.queryByText(/registration charge/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Candidate type" })).not.toBeInTheDocument();
  });

  it("lists the profiles on the pricing card", () => {
    render(<PricingCard data={internship()} onEdit={vi.fn()} onToggle={vi.fn()} />);

    expect(screen.getByText("Profiles shown to candidates")).toBeInTheDocument();
    expect(screen.getByText("Cyber Security")).toBeInTheDocument();
    expect(screen.getByText("Remote | Pan India")).toBeInTheDocument();
    expect(screen.getByText("1 configured")).toBeInTheDocument();
  });
});

describe("Internship Program editor layout", () => {
  afterEach(cleanup);

  it("groups the fields into numbered, labelled cards, with profiles as the last one", () => {
    renderEditor();

    expect(screen.getByText("Program fee & timeline")).toBeInTheDocument();
    expect(screen.getByText("Program information")).toBeInTheDocument();
    expect(screen.getByText("Profiles")).toBeInTheDocument();
    // Two field cards, then the profiles card: 1, 2, 3.
    for (const number of ["1", "2", "3"]) {
      expect(screen.getByText(number)).toBeInTheDocument();
    }
  });

  it("shows what students pay and the refund window, and follows the admin's edits", () => {
    renderEditor();

    expect(screen.getByText("Students pay")).toBeInTheDocument();
    expect(screen.getByText("₹50,000", { selector: "span.tabular-nums" })).toBeInTheDocument();
    expect(screen.getByText("30 days")).toBeInTheDocument();

    fireEvent.change(screen.getByDisplayValue("50000"), { target: { value: "65000" } });
    fireEvent.change(screen.getByDisplayValue("30"), { target: { value: "45" } });

    expect(screen.getByText("₹65,000", { selector: "span.tabular-nums" })).toBeInTheDocument();
    expect(screen.getByText("45 days")).toBeInTheDocument();
  });

  it("shows a dash instead of 0 days while the timeline is empty", () => {
    renderEditor(internship({ selectionTimeline: "" }));

    expect(screen.getByText("Refundable if not selected within").nextSibling).toHaveTextContent("—");
  });

  it("does not add the fee summary to the other programs", () => {
    renderEditor(internship({ id: "corporateLaunchpad", totalAmount: 1000, registrationCharge: 100 }));

    expect(screen.queryByText("Students pay")).not.toBeInTheDocument();
  });
});
