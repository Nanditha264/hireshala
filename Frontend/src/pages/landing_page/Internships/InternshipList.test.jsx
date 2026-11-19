import { render, screen, fireEvent } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import InternshipList from "./InternshipList";

const hookState = vi.hoisted(() => ({isLoadingMore: false, hasMore:false}));

vi.mock("../../../features/internships/hooks/useInternships", () => ({
  useInternships: () => ({
    searchVal: "",
    workMode: "all",
    visibleInternships: [{ id: "1", title: "Dev" }],
    filteredCount: 1,
    isLoading: false,
    hasMore: hookState.hasMore,
    isLoadingMore: hookState.isLoadingMore,
    loadMore: vi.fn(),
    handleSearchChange: vi.fn(),
    handleWorkModeChange: vi.fn(),
  }),
}));
vi.mock("../../../hooks/useSEO", () => ({ useSEO: vi.fn() }));
vi.mock("../../../hooks/useIntersectionObserver", () => ({
  useIntersectionObserver: () => ({ current: null }),
}));
vi.mock("../../../components/cards/OpportunityCard/OpportunityHero", () => ({ default: () => null }));
vi.mock("../../../components/cards/OpportunityCard/OpportunitySearch", () => ({ default: () => null }));
vi.mock("../../../components/cards/InternshipCard/SkeletonCard", () => ({ default: () => <div data-testid="skeleton" /> }));
vi.mock("../../../components/cards/OpportunityCard/OpportunityCard", () => ({
  default: ({ opportunity, onClick }) => (
    <button data-testid="card" onClick={() => onClick(opportunity)}>card</button>
  ),
}));
vi.mock("../Home/components/OpportunityDetailModal", () => ({
  default: ({ isOpen, onClose }) => isOpen ? ( <div data-testid="modal">
        <button onClick={onClose}>close</button>
  </div>
  ) : null,
}));

describe("InternshipList", () => {

    beforeEach(() => {
      hookState.isLoadingMore = false;
      hookState.hasMore = false;
    });

  it("opens the popup when a card is clicked", () => {
    render(<InternshipList />);
    expect(screen.queryByTestId("modal")).toBeNull();
    fireEvent.click(screen.getAllByTestId("card")[0]);
    expect(screen.getByTestId("modal")).toBeTruthy();
  });

  it("opens the popup from the desktop card", () => {
  render(<InternshipList />);
  const cards = screen.getAllByTestId("card");
  fireEvent.click(cards[cards.length - 1]); // desktop grid renders last
  expect(screen.getByTestId("modal")).toBeTruthy();
});

it("closes the popup", () => {
  render(<InternshipList />);
  fireEvent.click(screen.getAllByTestId("card")[0]);
  fireEvent.click(screen.getByText("close"));
  expect(screen.queryByTestId("modal")).toBeNull();
});

it("shows skeletons while loading more", () => {
  hookState.isLoadingMore = true;
  render(<InternshipList />);
  expect(screen.getAllByTestId("skeleton").length).toBe(8);
});

it("renders the scroll sentry when more items exist", () => {
  hookState.hasMore = true;
  const { container } = render(<InternshipList />);
  expect(container.querySelector(".pointer-events-none")).toBeTruthy();
});
});