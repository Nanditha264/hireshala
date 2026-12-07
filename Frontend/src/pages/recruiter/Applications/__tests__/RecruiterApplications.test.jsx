import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("../../../../services/recuriter/recruiter-candidate&interview", () => ({
  getRecruiterApplicationStats: vi.fn(),
  getRecruiterApplications: vi.fn(),
  getCandidateApplicationProfile: vi.fn(),
  updateRecruiterApplicationStatus: vi.fn(),
}));

vi.mock("react-hot-toast", () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

import {
  getRecruiterApplicationStats,
  getRecruiterApplications,
  getCandidateApplicationProfile,
  updateRecruiterApplicationStatus,
} from "../../../../services/recuriter/recruiter-candidate&interview";
import {
  mapRecruiterApplication,
  formatOpportunityCompensation,
} from "../../common/applicationHelper";
import ApplicationTable from "../ApplicationTable";
import CandidateProfilePanel from "../CandidateProfilePanel";
import Applications from "../Applications";

describe("Recruiter Applications mapping & rendering", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  describe("mapRecruiterApplication & formatOpportunityCompensation", () => {
    it("extracts mobile from personal.contactNumber, skills from preferences.skills, and job package range", () => {
      const mapped = mapRecruiterApplication({
        _id: "app-1",
        applicationType: "JOB",
        status: "APPLIED",
        candidateId: {
          _id: "u-1",
          firstName: "Asha",
          lastName: "Rao",
          email: "asha@example.com",
          personal: { contactNumber: "9876543210" },
          preferences: { skills: ["React", "Node.js"] },
        },
        jobId: {
          _id: "job-1",
          title: "Backend Engineer",
          department: "Engineering",
          package: { isNotDisclosed: false, minCTC: 600000, maxCTC: 1000000 },
        },
      });

      expect(mapped.phone).toBe("9876543210");
      expect(mapped.mobile).toBe("9876543210");
      expect(mapped.skills).toBe("React, Node.js");
      expect(mapped.department).toBe("Engineering");
      expect(mapped.salary).toBe("₹6,00,000 - ₹10,00,000");
      expect(mapped.type).toBe("Full Time");
    });

    it("formats paid internship stipend, unpaid internship, undisclosed job, and single-bound CTC without hardcoded fallbacks", () => {
      const paidIntern = mapRecruiterApplication({
        _id: "app-2",
        applicationType: "INTERNSHIP",
        status: "APPLIED",
        candidateId: {
          _id: "u-2",
          firstName: "Nand",
          lastName: "Sharma",
          email: "nand@example.com",
          personal: { whatsappNumber: "9123456789" },
          skills: ["Python", "SQL"],
        },
        internshipId: {
          _id: "int-1",
          title: "Software Engineer",
          department: "Product",
          internshipType: "Paid",
          stipend: { min: 15000, max: 20000 },
        },
      });

      expect(paidIntern.phone).toBe("9123456789");
      expect(paidIntern.skills).toBe("Python, SQL");
      expect(paidIntern.salary).toBe("₹15,000 - ₹20,000/month");
      expect(paidIntern.type).toBe("Internship");

      const unpaidIntern = mapRecruiterApplication({
        _id: "app-3",
        applicationType: "INTERNSHIP",
        internshipId: {
          _id: "int-2",
          title: "Design Intern",
          internshipType: "Unpaid",
          stipend: { min: 0, max: 0 },
        },
      });
      expect(unpaidIntern.salary).toBe("Unpaid");

      const undisclosedJob = mapRecruiterApplication({
        _id: "app-4",
        applicationType: "JOB",
        jobId: {
          _id: "job-2",
          title: "Analyst",
          package: { isNotDisclosed: true, minCTC: null, maxCTC: null },
        },
      });
      expect(undisclosedJob.salary).toBe("Not Disclosed");

      const minOnlyJob = mapRecruiterApplication({
        _id: "app-5",
        applicationType: "JOB",
        jobId: {
          _id: "job-3",
          title: "QA",
          package: { isNotDisclosed: false, minCTC: 500000, maxCTC: null },
        },
      });
      expect(minOnlyJob.salary).toBe("₹5,00,000");

      const missingOppData = mapRecruiterApplication({
        _id: "app-6",
        applicationType: "JOB",
        jobId: { _id: "job-4", title: "Support" },
      });
      expect(missingOppData.salary).toBe("");
      expect(missingOppData.phone).toBe("");
      expect(missingOppData.skills).toBe("");

      expect(formatOpportunityCompensation({ internshipType: "Paid", stipend: { min: 12000, max: 0 } }, true)).toBe("₹12,000/month");
      expect(formatOpportunityCompensation({ package: { isNotDisclosed: false, minCTC: null, maxCTC: 800000 } }, false)).toBe("₹8,00,000");
    });

    it("preserves Shortlisted and Selected default status mapping with updated fields", () => {
      const shortlisted = mapRecruiterApplication(
        {
          _id: "app-s",
          applicationType: "JOB",
          candidateId: {
            firstName: "A",
            lastName: "B",
            personal: { contactNumber: "9000011111" },
            preferences: { skills: ["Go"] },
          },
          jobId: { title: "Go Dev", package: { minCTC: 900000, maxCTC: 1200000 } },
        },
        0,
        "SHORTLISTED"
      );
      expect(shortlisted.status).toBe("Shortlisted");
      expect(shortlisted.phone).toBe("9000011111");
      expect(shortlisted.skills).toBe("Go");
      expect(shortlisted.salary).toBe("₹9,00,000 - ₹12,00,000");

      const selected = mapRecruiterApplication(
        {
          _id: "app-sel",
          applicationType: "INTERNSHIP",
          candidateId: {
            firstName: "C",
            lastName: "D",
            personal: { contactNumber: "9000022222" },
            skills: ["Figma"],
          },
          internshipId: { title: "UI Intern", internshipType: "Paid", stipend: { min: 10000, max: 10000 } },
        },
        0,
        "ACCEPTED"
      );
      expect(selected.status).toBe("Selected");
      expect(selected.phone).toBe("9000022222");
      expect(selected.skills).toBe("Figma");
      expect(selected.salary).toBe("₹10,000/month");
    });
  });

  describe("ApplicationTable rendering", () => {
    it("displays mobile, skills, and corresponding job/internship compensation for multiple applicants", () => {
      const rows = [
        mapRecruiterApplication({
          _id: "r-1",
          applicationType: "JOB",
          status: "APPLIED",
          candidateId: {
            _id: "c-1",
            firstName: "Asha",
            lastName: "Rao",
            email: "asha@example.com",
            personal: { contactNumber: "9876543210" },
            preferences: { skills: ["React", "Node.js"] },
          },
          jobId: {
            _id: "j-1",
            title: "Frontend Dev",
            department: "Engineering",
            package: { isNotDisclosed: false, minCTC: 600000, maxCTC: 900000 },
          },
        }),
        mapRecruiterApplication({
          _id: "r-2",
          applicationType: "INTERNSHIP",
          status: "APPLIED",
          candidateId: {
            _id: "c-2",
            firstName: "Nand",
            lastName: "Sharma",
            email: "nand@example.com",
            personal: { contactNumber: "9988776655" },
            preferences: { skills: ["Java", "Spring Boot"] },
          },
          internshipId: {
            _id: "i-1",
            title: "Software Intern",
            department: "Platform",
            internshipType: "Paid",
            stipend: { min: 15000, max: 25000 },
          },
        }),
        mapRecruiterApplication({
          _id: "r-3",
          applicationType: "INTERNSHIP",
          status: "APPLIED",
          candidateId: {
            _id: "c-3",
            firstName: "Mia",
            lastName: "Das",
            email: "mia@example.com",
            personal: {},
            preferences: { skills: [] },
          },
          internshipId: {
            _id: "i-2",
            title: "Content Intern",
            internshipType: "Unpaid",
            stipend: { min: 0, max: 0 },
          },
        }),
      ];

      render(<ApplicationTable candidates={rows} pagination={{ page: 1, limit: 10, total: 3, totalPages: 1 }} />);

      expect(screen.getByText("9876543210")).toBeInTheDocument();
      expect(screen.getByText("React, Node.js")).toBeInTheDocument();
      expect(screen.getByText("₹6,00,000 - ₹9,00,000")).toBeInTheDocument();

      expect(screen.getByText("9988776655")).toBeInTheDocument();
      expect(screen.getByText("Java, Spring Boot")).toBeInTheDocument();
      expect(screen.getByText("₹15,000 - ₹25,000/month")).toBeInTheDocument();

      expect(screen.getByText("Unpaid")).toBeInTheDocument();
      const bodyRows = screen.getAllByRole("row").slice(1);
      expect(within(bodyRows[2]).getAllByText("—").length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("CandidateProfilePanel & Applications integration", () => {
    it("displays phone, skills, and appropriate compensation label in CandidateProfilePanel", () => {
      const jobCandidate = mapRecruiterApplication({
        _id: "app-job",
        applicationType: "JOB",
        status: "APPLIED",
        candidateId: {
          firstName: "Asha",
          lastName: "Rao",
          email: "asha@example.com",
          personal: { contactNumber: "9876543210" },
          preferences: { skills: ["React", "TypeScript"] },
        },
        jobId: {
          title: "Backend Engineer",
          department: "Engineering",
          package: { minCTC: 800000, maxCTC: 1200000 },
        },
      });

      render(<CandidateProfilePanel candidate={jobCandidate} isOpen={true} onClose={() => {}} />);

      expect(screen.getByText("Salary / CTC")).toBeInTheDocument();
      expect(screen.getByText("₹8,00,000 - ₹12,00,000")).toBeInTheDocument();
      expect(screen.getByText("9876543210")).toBeInTheDocument();
      expect(screen.getByText("React")).toBeInTheDocument();
      expect(screen.getByText("TypeScript")).toBeInTheDocument();
    });

    it("loads applications and preserves mobile, skills, and stipend when opening CandidateProfilePanel", async () => {
      getRecruiterApplicationStats.mockResolvedValue({
        success: true,
        data: { total: 1, applied: 1, shortlisted: 0, selected: 0 },
      });
      getRecruiterApplications.mockResolvedValue({
        success: true,
        data: {
          applications: [
            {
              _id: "app-10",
              applicationType: "INTERNSHIP",
              status: "APPLIED",
              candidateId: {
                _id: "u-10",
                firstName: "Nand",
                lastName: "Sharma",
                email: "nand@example.com",
                personal: { contactNumber: "9111222333" },
                skills: ["JavaScript", "CSS"],
              },
              internshipId: {
                _id: "int-10",
                title: "software engineer",
                department: "Engineering",
                internshipType: "Paid",
                stipend: { min: 10000, max: 15000 },
              },
            },
          ],
          pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
        },
      });
      getCandidateApplicationProfile.mockResolvedValue({
        success: true,
        data: {
          _id: "app-10",
          applicationType: "INTERNSHIP",
          candidate: {
            name: "Nand Sharma",
            email: "nand@example.com",
            phone: "9111222333",
            skills: ["JavaScript", "CSS"],
            experience: {
              fullTimeExperiences: [
                {
                  jobTitle: "Frontend Developer",
                  companyName: "Acme Ltd",
                  startDate: "2022-01-01",
                  endDate: "2023-02-01",
                },
              ],
              internshipExperiences: [
                {
                  jobTitle: "Web Development Intern",
                  companyName: "Beta Labs",
                  startDate: "2024-01-01",
                  endDate: "2024-03-01",
                },
                {
                  jobTitle: "UX Design Intern",
                  companyName: "Gamma Studio",
                  startDate: "2025-11-01",
                  currentlyWorking: false,
                },
              ],
            },
          },
          internshipId: {
            _id: "int-10",
            title: "software engineer",
            department: "Engineering",
            internshipType: "Paid",
            stipend: { min: 10000, max: 15000 },
          },
          resume: { url: "https://example.com/nand.pdf" },
        },
      });

      render(
        <MemoryRouter>
          <Applications />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(screen.getByText("9111222333")).toBeInTheDocument();
      });
      expect(screen.getByText("JavaScript, CSS")).toBeInTheDocument();
      expect(screen.getByText("₹10,000 - ₹15,000/month")).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: /^View$/i }));

      await waitFor(() => {
        expect(getCandidateApplicationProfile).toHaveBeenCalledWith("app-10");
        expect(screen.getByText("Monthly Stipend")).toBeInTheDocument();
      });
      expect(screen.getAllByText("9111222333").length).toBeGreaterThanOrEqual(2);
      expect(screen.getByText("JavaScript")).toBeInTheDocument();
      expect(screen.getByText("CSS")).toBeInTheDocument();
      expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
      expect(screen.getByText("Acme Ltd")).toBeInTheDocument();
      expect(screen.getByText("Web Development Intern")).toBeInTheDocument();
      expect(screen.getByText("Beta Labs")).toBeInTheDocument();
      expect(screen.getByText("UX Design Intern")).toBeInTheDocument();
      expect(screen.getByText("Period: Nov 2025 - Present")).toBeInTheDocument();
      expect(screen.getAllByText("Internship Experience")).toHaveLength(2);
      expect(screen.getByText("Full-Time Work Experience")).toBeInTheDocument();
      expect(screen.getAllByText("Experience: 1 year 1 month").length).toBeGreaterThan(0);
      expect(screen.getAllByText("Experience: 2 months").length).toBeGreaterThan(0);
    });

    it("keeps Shortlist visible for Applied candidates and keeps Reject and Select Candidate functional", async () => {
      const appliedCandidate = mapRecruiterApplication({
        _id: "app-applied",
        applicationType: "JOB",
        status: "APPLIED",
        candidateId: {
          firstName: "Asha",
          lastName: "Rao",
          email: "asha@example.com",
          personal: { contactNumber: "9876543210" },
          preferences: { skills: ["React"] },
        },
        jobId: {
          title: "Frontend Engineer",
          department: "Engineering",
          package: { minCTC: 600000, maxCTC: 900000 },
        },
      });

      const onUpdateStatus = vi.fn().mockResolvedValue(undefined);
      const onClose = vi.fn();

      render(
        <CandidateProfilePanel
          candidate={appliedCandidate}
          isOpen={true}
          onClose={onClose}
          onUpdateStatus={onUpdateStatus}
        />
      );

      const shortlistBtn = screen.getByRole("button", { name: /^Shortlist$/i });
      expect(shortlistBtn).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /^Reject$/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /^Select Candidate$/i })).toBeInTheDocument();

      fireEvent.click(shortlistBtn);
      await waitFor(() => {
        expect(onUpdateStatus).toHaveBeenCalledWith(appliedCandidate, "SHORTLISTED", "Shortlisted");
        expect(onClose).toHaveBeenCalledTimes(1);
      });

      fireEvent.click(screen.getByRole("button", { name: /^Reject$/i }));
      await waitFor(() => {
        expect(onUpdateStatus).toHaveBeenCalledWith(appliedCandidate, "REJECTED", "Rejected");
      });

      fireEvent.click(screen.getByRole("button", { name: /^Select Candidate$/i }));
      await waitFor(() => {
        expect(onUpdateStatus).toHaveBeenCalledWith(appliedCandidate, "ACCEPTED", "Selected");
      });
    });

    it.each(["Shortlisted", "SHORTLISTED", "shortlisted"])(
      "hides Shortlist in CandidateProfilePanel when status is %s and preserves Reject and Select Candidate",
      async (rawStatus) => {
        const shortlistedCandidate = {
          id: "app-shortlisted",
          applicationId: "app-shortlisted",
          name: "Asha Rao",
          email: "asha@example.com",
          role: "Frontend Engineer",
          department: "Engineering",
          type: "Full Time",
          status: rawStatus,
        };

        const onUpdateStatus = vi.fn().mockResolvedValue(undefined);
        const onClose = vi.fn();

        render(
          <CandidateProfilePanel
            candidate={shortlistedCandidate}
            isOpen={true}
            onClose={onClose}
            onUpdateStatus={onUpdateStatus}
          />
        );

        expect(screen.queryByRole("button", { name: /^Shortlist$/i })).not.toBeInTheDocument();
        expect(screen.getByText("Shortlisted")).toBeInTheDocument();

        const rejectBtn = screen.getByRole("button", { name: /^Reject$/i });
        const selectBtn = screen.getByRole("button", { name: /^Select Candidate$/i });
        expect(rejectBtn).toBeInTheDocument();
        expect(selectBtn).toBeInTheDocument();

        fireEvent.click(rejectBtn);
        await waitFor(() => {
          expect(onUpdateStatus).toHaveBeenCalledWith(shortlistedCandidate, "REJECTED", "Rejected");
        });

        fireEvent.click(selectBtn);
        await waitFor(() => {
          expect(onUpdateStatus).toHaveBeenCalledWith(shortlistedCandidate, "ACCEPTED", "Selected");
        });
      }
    );

    it("keeps main table Shortlist functional and hides Shortlist in View panel after shortlisting", async () => {
      getRecruiterApplicationStats.mockResolvedValue({
        success: true,
        data: { total: 1, applied: 1, shortlisted: 0, selected: 0 },
      });

      const baseApp = {
        _id: "app-20",
        applicationType: "JOB",
        candidateId: {
          _id: "u-20",
          firstName: "Asha",
          lastName: "Rao",
          email: "asha@example.com",
          personal: { contactNumber: "9876543210" },
          preferences: { skills: ["React", "TypeScript"] },
        },
        jobId: {
          _id: "j-20",
          title: "Frontend Engineer",
          department: "Engineering",
          package: { minCTC: 600000, maxCTC: 900000 },
        },
      };

      getRecruiterApplications
        .mockResolvedValueOnce({
          success: true,
          data: {
            applications: [{ ...baseApp, status: "APPLIED" }],
            pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
          },
        })
        .mockResolvedValue({
          success: true,
          data: {
            applications: [{ ...baseApp, status: "SHORTLISTED" }],
            pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
          },
        });

      updateRecruiterApplicationStatus.mockResolvedValue({
        success: true,
        data: { status: "SHORTLISTED" },
      });

      getCandidateApplicationProfile.mockResolvedValue({
        success: true,
        data: {
          _id: "app-20",
          applicationType: "JOB",
          status: "SHORTLISTED",
          candidate: {
            name: "Asha Rao",
            email: "asha@example.com",
            phone: "9876543210",
            skills: ["React", "TypeScript"],
          },
          jobId: baseApp.jobId,
          resume: { url: "https://example.com/asha.pdf" },
        },
      });

      render(
        <MemoryRouter>
          <Applications />
        </MemoryRouter>
      );

      await waitFor(() => {
        expect(screen.getByText("Asha Rao")).toBeInTheDocument();
      });

      const tableShortlistBtn = screen.getByRole("button", { name: /^Shortlist$/i });
      fireEvent.click(tableShortlistBtn);

      const confirmShortlistBtn = await screen.findByRole("button", { name: /Yes, Shortlist/i });
      fireEvent.click(confirmShortlistBtn);

      await waitFor(() => {
        expect(updateRecruiterApplicationStatus).toHaveBeenCalledWith("app-20", "SHORTLISTED");
      });

      await waitFor(() => {
        expect(screen.queryByRole("button", { name: /^Shortlist$/i })).not.toBeInTheDocument();
      });

      fireEvent.click(screen.getByRole("button", { name: /^View$/i }));

      await waitFor(() => {
        expect(getCandidateApplicationProfile).toHaveBeenCalledWith("app-20");
        expect(screen.getByText("Candidate Application")).toBeInTheDocument();
      });

      const panel = screen.getByText("Candidate Application").closest("div").parentElement.parentElement;
      expect(within(panel).queryByRole("button", { name: /^Shortlist$/i })).not.toBeInTheDocument();
      expect(within(panel).getByRole("button", { name: /^Reject$/i })).toBeInTheDocument();
      expect(within(panel).getByRole("button", { name: /^Select Candidate$/i })).toBeInTheDocument();
    });
  });
});
