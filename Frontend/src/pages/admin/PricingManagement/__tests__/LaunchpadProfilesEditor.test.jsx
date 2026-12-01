import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import EditPricingModal from "../components/EditPricingModal";
import PricingCard from "../components/PricingCard";

const launchpad = (over = {}) => ({
  id: "corporateLaunchpad",
  title: "Corporate Launchpad",
  subtitle: "Program fee and duration.",
  iconType: "launchpad",
  section: "candidate",
  isAvailable: true,
  totalAmount: 120000,
  programDuration: 12,
  registrationCharge: 1000,
  candidateWaitlist: 500,
  deploymentCommitment: 60,
  candidateType: "Student / Fresher",
  programName: "Corporate Launchpad",
  description: "Career bootcamp.",
  profiles: [{ profileName: "Data Science", locationAndWorkmode: "Remote | Pan India", description: "Work with data." }],
  ...over,
});

// The editor gives every card an id of its own; that id is never part of what is saved.
const withoutIds = (profiles) =>
  profiles.map((profile) => {
    const copy = { ...profile };
    delete copy.uid;
    return copy;
  });

const renderEditor = (section = launchpad()) => {
  const onSave = vi.fn().mockResolvedValue();
  render(<EditPricingModal section={section} isOpen onClose={vi.fn()} onSave={onSave} />);
  return onSave;
};

describe("Corporate Launchpad profiles editor", () => {
  afterEach(cleanup);

  it("shows the profiles the admin already saved", () => {
    renderEditor();

    expect(screen.getByLabelText("Profile Name")).toHaveValue("Data Science");
    expect(screen.getByLabelText(/location & workmode/i)).toHaveValue("Remote | Pan India");
    expect(screen.getByLabelText("Description")).toHaveValue("Work with data.");
    expect(screen.getByText("PROFILE #1")).toBeInTheDocument();
  });

  it("adds a profile, fills it in and saves it with the others", async () => {
    const onSave = renderEditor();

    fireEvent.click(screen.getByRole("button", { name: /add profile/i }));
    const names = screen.getAllByLabelText("Profile Name");
    const places = screen.getAllByLabelText(/location & workmode/i);
    const descriptions = screen.getAllByLabelText("Description");
    expect(names).toHaveLength(2);

    fireEvent.change(names[1], { target: { value: "Cloud & DevOps" } });
    fireEvent.change(places[1], { target: { value: "Hybrid | Pune" } });
    fireEvent.change(descriptions[1], { target: { value: "Run cloud platforms." } });
    fireEvent.click(screen.getByRole("button", { name: /^save$/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
    expect(withoutIds(onSave.mock.calls[0][0].profiles)).toEqual([
      { profileName: "Data Science", locationAndWorkmode: "Remote | Pan India", description: "Work with data." },
      { profileName: "Cloud & DevOps", locationAndWorkmode: "Hybrid | Pune", description: "Run cloud platforms." },
    ]);
  });

  it("removes a profile", async () => {
    const onSave = renderEditor(
      launchpad({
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
    renderEditor(launchpad({ profiles: [] }));

    expect(screen.getByText(/no profiles yet/i)).toBeInTheDocument();
  });

  it("groups the fields into labelled cards", () => {
    renderEditor();

    for (const title of ["Program fees", "Program setup", "Who can join", "Program information"]) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
  });

  it("shows what is payable now and what remains, and updates as the fees change", () => {
    renderEditor();

    expect(screen.getByText("₹1,20,000")).toBeInTheDocument();
    expect(screen.getByText("₹1,19,000")).toBeInTheDocument();

    fireEvent.change(screen.getByDisplayValue("1000"), { target: { value: "5000" } });

    expect(screen.getByText("₹1,15,000")).toBeInTheDocument();
  });

  it("uses the Corporate Launchpad title and explains what can be edited", () => {
    renderEditor();

    expect(screen.getByRole("dialog", { name: "Edit Corporate Launchpad Settings" })).toBeInTheDocument();
    expect(screen.getByText(/add multiple profiles with plain text location/i)).toBeInTheDocument();
  });

  it("closes with the Close button, the Cancel button, Escape and a click outside", () => {
    const onClose = vi.fn();
    render(<EditPricingModal section={launchpad()} isOpen onClose={onClose} onSave={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "Close modal" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    fireEvent.keyDown(window, { key: "Escape" });
    fireEvent.click(screen.getByRole("button", { name: "Dismiss backdrop" }));

    expect(onClose).toHaveBeenCalledTimes(4);
  });

  it("does not close when clicking inside the dialog", () => {
    const onClose = vi.fn();
    render(<EditPricingModal section={launchpad()} isOpen onClose={onClose} onSave={vi.fn()} />);

    fireEvent.click(screen.getByRole("dialog"));

    expect(onClose).not.toHaveBeenCalled();
  });

  it("gives the page its scroll back when it closes", () => {
    const { unmount } = render(
      <EditPricingModal section={launchpad()} isOpen onClose={vi.fn()} onSave={vi.fn()} />
    );
    expect(document.body.style.overflow).toBe("hidden");

    unmount();

    expect(document.body.style.overflow).toBe("");
  });

  it("groups the candidate type checkboxes under one labelled fieldset", () => {
    renderEditor();

    expect(screen.getByRole("group", { name: "Candidate type" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Candidate type" }).tagName).toBe("FIELDSET");
  });

  it("is a real dialog element, with a real button behind it to dismiss", () => {
    renderEditor();

    expect(screen.getByRole("dialog").tagName).toBe("DIALOG");
    expect(screen.getByRole("button", { name: "Dismiss backdrop" }).tagName).toBe("BUTTON");
  });

  it("shows candidate types as checkboxes, ticked from what the admin saved", () => {
    renderEditor(launchpad({ candidateType: "Student / Experienced" }));

    expect(screen.getByRole("checkbox", { name: "Student" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Fresher" })).not.toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Experienced" })).toBeChecked();
  });

  it("saves the ticked candidate types in a fixed order", async () => {
    const onSave = renderEditor(launchpad({ candidateType: "Student" }));

    fireEvent.click(screen.getByRole("checkbox", { name: "Experienced" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Fresher" }));
    fireEvent.click(screen.getByRole("button", { name: /^save$/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalled());
    expect(onSave.mock.calls[0][0].candidateType).toBe("Student / Fresher / Experienced");
  });

  it("always keeps at least one candidate type ticked", () => {
    renderEditor(launchpad({ candidateType: "Fresher" }));

    fireEvent.click(screen.getByRole("checkbox", { name: "Fresher" }));

    expect(screen.getByRole("checkbox", { name: "Fresher" })).toBeChecked();
  });

  it("understands older free-text values", () => {
    renderEditor(launchpad({ candidateType: "Student / Fresher Only" }));

    expect(screen.getByRole("checkbox", { name: "Student" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Fresher" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Experienced" })).not.toBeChecked();
  });

  it("lists the profiles on the pricing card", () => {
    render(<PricingCard data={launchpad()} onEdit={vi.fn()} onToggle={vi.fn()} />);

    expect(screen.getByText("Profiles shown to candidates")).toBeInTheDocument();
    expect(screen.getByText("Data Science")).toBeInTheDocument();
    expect(screen.getByText("Remote | Pan India")).toBeInTheDocument();
    expect(screen.getByText("Work with data.")).toBeInTheDocument();
    expect(screen.getByText("1 configured")).toBeInTheDocument();
  });
});
