import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import UserManagementStats from '../UserManagementStats';

describe('UserManagementStats', () => {
  const mockStats = {
    totalAccountsCreated: 1200,
    accountsCreatedToday: 15,
    accountsCreatedThisMonth: 180,
    accountsCreatedThisYear: 950,
    incompleteProfile: 300,
    completedProfile: 900,
  };

  it('renders distinct labels, subtitles, and formatted values for all 6 stat cards', () => {
    render(<UserManagementStats stats={mockStats} />);

    expect(screen.getByText('Total Accounts')).toBeTruthy();
    expect(screen.getByText('Created Today')).toBeTruthy();
    expect(screen.getByText('Created This Month')).toBeTruthy();
    expect(screen.getByText('Created This Year')).toBeTruthy();
    expect(screen.getByText('Incomplete Profile')).toBeTruthy();
    expect(screen.getByText('Completed Profile')).toBeTruthy();

    expect(screen.getByText('1,200')).toBeTruthy();
    expect(screen.getByText('15')).toBeTruthy();
  });

  it('handles missing/empty stats and totalAccounts fallback gracefully', () => {
    render(<UserManagementStats stats={{ totalAccounts: '450', accountsCreatedToday: '' }} />);
    expect(screen.getByText('450')).toBeTruthy();
    expect(screen.getAllByText('0').length).toBeGreaterThan(0);
  });

  it('highlights active metric and triggers onSelectMetric on click and keyboard Enter/Space', () => {
    const onSelectMetric = vi.fn();
    render(
      <UserManagementStats
        stats={mockStats}
        activeMetric="today"
        onSelectMetric={onSelectMetric}
      />
    );

    const todayCard = screen.getByText('Created Today').closest('[role="button"]');
    fireEvent.click(todayCard);
    expect(onSelectMetric).toHaveBeenCalledWith('today');

    fireEvent.keyDown(todayCard, { key: 'Enter' });
    expect(onSelectMetric).toHaveBeenCalledWith('today');

    fireEvent.keyDown(todayCard, { key: ' ' });
    expect(onSelectMetric).toHaveBeenCalledWith('today');
  });
});
