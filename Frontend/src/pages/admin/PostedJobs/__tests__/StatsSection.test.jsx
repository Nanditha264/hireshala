import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatsSection from '../components/StatsSection';

vi.mock('../../../../components/admin/common', () => ({
  AdminStatsGrid: ({ stats }) => (
    <div>
      {stats.map((stat) => (
        <span key={stat.title} data-testid={stat.title}>
          {stat.value}
        </span>
      ))}
    </div>
  ),
}));

describe('StatsSection', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts jobs posted today, this month and this year from real dates', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 20, 12, 0, 0));

    const jobs = [
      { postedDate: '2026-11-20' },
      { postedDate: '2026-11-02' },
      { postedDate: '2026-03-15' },
      { postedDate: '2025-12-31' },
      { postedDate: '' },
    ];

    render(<StatsSection jobs={jobs} />);

    expect(screen.getByTestId('Total Jobs').textContent).toBe('5');
    expect(screen.getByTestId('Posted Today').textContent).toBe('1');
    expect(screen.getByTestId('Posted This Month').textContent).toBe('2');
    expect(screen.getByTestId('Posted This Year').textContent).toBe('3');
  });

  it('shows zeros when there are no jobs instead of fake numbers', () => {
    render(<StatsSection />);

    expect(screen.getByTestId('Total Jobs').textContent).toBe('0');
    expect(screen.getByTestId('Posted Today').textContent).toBe('0');
    expect(screen.getByTestId('Posted This Month').textContent).toBe('0');
    expect(screen.getByTestId('Posted This Year').textContent).toBe('0');
  });
});
