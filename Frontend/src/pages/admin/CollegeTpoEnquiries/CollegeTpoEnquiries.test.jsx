import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi, test, expect } from "vitest";
import CollegeEnquiries from "./CollegeTpoEnquiries";
import { getAllCollegeEnquiries } from "../../../services/college/collegeEnquiry";

vi.mock("../../../services/college/collegeEnquiry", () => ({
  getAllCollegeEnquiries: vi.fn(),
  createCollegeEnquiry: vi.fn(),
}));

const base = {
  tpoName: "TPO",
  collegeEmail: "a@x.com",
  tpoEmail: "t@x.com",
  city: "Delhi",
  state: "Delhi",
  courses: ["B.Tech"],
  requirements: ["Internship"],
};

const rows = [
  { ...base, id: 1, collegeName: "Alpha College", status: "New", createdAt: new Date().toISOString() },
  { ...base, _id: 2, collegeName: "Beta Institute", status: "Contacted", createdAt: "2020-01-01T00:00:00Z" },
  { ...base, id: 3, collegeName: "Gamma", status: "New", createdAt: "not-a-date" },
];

const loaded = async () => {
  await waitFor(() => expect(getAllCollegeEnquiries).toHaveBeenCalled());
};

test("loads and lists enquiries", async () => {
  getAllCollegeEnquiries.mockResolvedValue({ data: { enquiries: rows, total: 3 } });
  render(<CollegeEnquiries />);
  expect(await screen.findByText("3 records")).toBeInTheDocument();
});

test("handles a response with enquiries at the top level", async () => {
  getAllCollegeEnquiries.mockResolvedValue({ enquiries: rows });
  render(<CollegeEnquiries />);
  expect(await screen.findByText("3 records")).toBeInTheDocument();
});

test("handles an unexpected response shape", async () => {
  getAllCollegeEnquiries.mockResolvedValue({ data: "oops" });
  render(<CollegeEnquiries />);
  await loaded();
  expect(await screen.findByText("0 records")).toBeInTheDocument();
});

test("handles an API error", async () => {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  getAllCollegeEnquiries.mockRejectedValue(new Error("fail"));
  render(<CollegeEnquiries />);
  await loaded();
  await waitFor(() => expect(spy).toHaveBeenCalled());
  expect(screen.getByText("0 records")).toBeInTheDocument();
  spy.mockRestore();
});

test("search filters the list", async () => {
  getAllCollegeEnquiries.mockResolvedValue({ data: { enquiries: rows, total: 3 } });
  render(<CollegeEnquiries />);
  await screen.findByText("3 records");
  fireEvent.change(screen.getByPlaceholderText(/search college/i), {
    target: { value: "alpha" },
  });
  expect(await screen.findByText("1 record")).toBeInTheDocument();
});