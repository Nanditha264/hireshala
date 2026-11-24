import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import UnderReviewStats from '../components/UnderReviewStats';

const card = (title) => screen.getByText(title).parentElement.parentElement;

describe('UnderReviewStats', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts waiting, posted today, posted this month and rejected items', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 20, 12, 0, 0));

    const items = [
      { status: 'Under Review', postedDate: '2026-11-20' },
      { status: 'Under Review', postedDate: '2026-11-02' },
      { status: 'Recheck', postedDate: '2026-10-30' },
      { status: 'Rejected', postedDate: '2026-11-20' },
      { status: 'Rejected', postedDate: '2025-03-01' },
      { status: 'Rejected', postedDate: '' },
    ];

    render(<UnderReviewStats items={items} />);

    expect(card('Waiting for Review')).toHaveTextContent('3');
    expect(card('Posted Today')).toHaveTextContent('2');
    expect(card('Posted This Month')).toHaveTextContent('3');
    expect(card('Total Rejected')).toHaveTextContent('3');
  });

  it('shows zeros when nothing is in the queue', () => {
    render(<UnderReviewStats />);

    ['Waiting for Review', 'Posted Today', 'Posted This Month', 'Total Rejected'].forEach((title) =>
      expect(card(title)).toHaveTextContent('0')
    );
  });

  it('tolerates items without a posted date', () => {
    render(<UnderReviewStats items={[{ status: 'Under Review' }]} />);

    expect(card('Waiting for Review')).toHaveTextContent('1');
    expect(card('Posted Today')).toHaveTextContent('0');
  });
});
