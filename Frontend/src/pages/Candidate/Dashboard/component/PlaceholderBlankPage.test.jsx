import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PlaceholderBlankPage from "./PlaceholderBlankPage";

const renderAt = (path, props = {}) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <PlaceholderBlankPage {...props} />
    </MemoryRouter>
  );

describe("PlaceholderBlankPage", () => {
  it("uses the pageName prop when given", () => {
    renderAt("/anything", { pageName: "Reports" });
    expect(
      screen.getByRole("heading", { name: "This is Reports page" })
    ).toBeInTheDocument();
    expect(screen.getByText("/anything")).toBeInTheDocument();
  });

  it.each([
    ["/student/career-support", "career guidance"],
    ["/student/applications", "applications"],
    ["/student/opportunities/internships", "internships"],
    ["/student/opportunities/job-openings", "job openings"],
    ["/student/go-premium", "go premium"],
    ["/candidate/settings", "settings"],
    ["/something-else", "placeholder"],
  ])("derives the name from %s", (path, expected) => {
    renderAt(path);
    expect(
      screen.getByRole("heading", { name: `This is ${expected} page` })
    ).toBeInTheDocument();
    expect(screen.getByText(path)).toBeInTheDocument();
  });
});