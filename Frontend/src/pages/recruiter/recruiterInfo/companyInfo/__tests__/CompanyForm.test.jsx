import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CompanyForm from "../CompanyForm";

const h = vi.hoisted(() => ({ get: vi.fn(), save: vi.fn() }));

vi.mock("../../../../../utils/privateApi", () => ({ default: { get: h.get } }));
vi.mock("../../../../../services/recuriter/recruiter-profile", () => ({
  companyInfo: h.save,
}));

const filledCompany = {
  organizationName: "Acme Inc",
  officialEmail: "hr@acme.com",
  contactNumber: "9876543210",
  industry: "Technology",
  companySize: "51-200",
  headquartersLocation: "Pune",
  fullAddress: "MG Road, Pune",
};

const respondWith = (company) => h.get.mockResolvedValue({ data: { data: company } });

const NOTICE = /already filled in and can't be changed here/i;

describe("CompanyForm - locked company", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("shows the notice, read-only fields and a Continue button for a filled company", async () => {
    respondWith(filledCompany);

    render(<CompanyForm onSubmitSuccess={vi.fn()} onCancel={vi.fn()} />);

    expect(await screen.findByText(NOTICE)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /continue to dashboard/i })).toBeEnabled();
    expect(screen.getByLabelText(/official company email/i)).toBeDisabled();
    expect(screen.queryByRole("button", { name: /complete profile/i })).not.toBeInTheDocument();
  });

  it("continues to the dashboard without saving anything", async () => {
    respondWith(filledCompany);
    const onSubmitSuccess = vi.fn();

    render(<CompanyForm onSubmitSuccess={onSubmitSuccess} onCancel={vi.fn()} />);

    fireEvent.click(await screen.findByRole("button", { name: /continue to dashboard/i }));

    expect(onSubmitSuccess).toHaveBeenCalledTimes(1);
    expect(h.save).not.toHaveBeenCalled();
  });

  it("keeps the Back button working", async () => {
    respondWith(filledCompany);
    const onCancel = vi.fn();

    render(<CompanyForm onSubmitSuccess={vi.fn()} onCancel={onCancel} />);

    await screen.findByText(NOTICE);
    fireEvent.click(screen.getByRole("button", { name: /back/i }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});

describe("CompanyForm - company still being filled in", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("stays editable when the company only has the signup placeholder number", async () => {
    respondWith({ ...filledCompany, contactNumber: "0000000000", companySize: "" });

    render(<CompanyForm onSubmitSuccess={vi.fn()} onCancel={vi.fn()} />);

    await waitFor(() => expect(h.get).toHaveBeenCalled());
    expect(await screen.findByRole("button", { name: /complete profile/i })).toBeInTheDocument();
    expect(screen.queryByText(NOTICE)).not.toBeInTheDocument();
    expect(screen.getByLabelText(/official company email/i)).toBeEnabled();
  });

  it("stays editable for a recruiter with no company yet", async () => {
    h.get.mockRejectedValue(new Error("not found"));

    render(<CompanyForm onSubmitSuccess={vi.fn()} onCancel={vi.fn()} />);

    expect(await screen.findByRole("button", { name: /complete profile/i })).toBeInTheDocument();
    expect(screen.queryByText(NOTICE)).not.toBeInTheDocument();
  });
});
