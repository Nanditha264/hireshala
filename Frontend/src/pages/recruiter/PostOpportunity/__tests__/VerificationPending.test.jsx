import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import VerificationPending from "../VerificationPending";

describe("VerificationPending banner", () => {
  it("renders nothing by default", () => {
    const { container } = render(<VerificationPending />);
    expect(container.firstChild).toBeNull();
  });

  it("renders nothing when the count is 0", () => {
    const { container } = render(<VerificationPending underReviewCount={0} />);
    expect(container.firstChild).toBeNull();
  });

  it("uses the singular form for one listing", () => {
    render(<VerificationPending underReviewCount={1} />);
    expect(screen.getByText("Your Jobs Are Under Review")).toBeDefined();
    expect(screen.getByText(/1 opportunity awaiting review/)).toBeDefined();
  });

  it("shows the real count for several listings", () => {
    render(<VerificationPending underReviewCount={3} />);
    expect(screen.getByText(/3 opportunities awaiting review/)).toBeDefined();
  });
});
