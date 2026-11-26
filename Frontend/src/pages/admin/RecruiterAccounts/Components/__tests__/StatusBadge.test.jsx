import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../StatusBadge';

describe('StatusBadge', () => {
  it.each([
    ['Pending Verification', 'Pending Verification'],
    ['Verified', 'Verified'],
    ['Rejected', 'Rejected'],
    ['Incomplete profiles', 'Incomplete Profile'],
    ['Something else', 'Something else'],
  ])('shows %s as %s', (status, label) => {
    render(<StatusBadge status={status} />);

    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.queryByText('Access blocked')).not.toBeInTheDocument();
  });

  it('adds an "Access blocked" note under the status of a blocked account', () => {
    render(<StatusBadge status="Verified" accessBlocked />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Access blocked')).toBeInTheDocument();
  });

  it('shows a blacklisted account once, with its own blocked note', () => {
    render(<StatusBadge status="Blacklist" accessBlocked />);

    expect(screen.getByText('Blacklist')).toBeInTheDocument();
    expect(screen.getAllByText('Access blocked')).toHaveLength(1);
  });

  it('copes with a missing status', () => {
    const { container } = render(<StatusBadge />);

    expect(container).not.toBeEmptyDOMElement();
  });
});
