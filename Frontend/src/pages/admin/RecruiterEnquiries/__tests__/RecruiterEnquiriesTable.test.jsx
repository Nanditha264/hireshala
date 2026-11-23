import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import RecruiterEnquiriesTable from '../components/RecruiterEnquiriesTable';

const mockEnquiry = {
  id: 'enq-1',
  uniqueId: 'ENQ-001',
  recruiterName: 'John Doe',
  companyName: 'Acme Corp',
  email: 'john@acme.com',
  mobile: '9876543210',
  designation: 'HR Lead',
  enquiryDate: '23 Nov 2026',
  category: 'Job Posting',
  subject: 'Cannot post job',
  status: 'Pending',
  message: 'Details about the issue',
};

describe('RecruiterEnquiriesTable', () => {
  it('shows loading message when isLoading is true', () => {
    render(<RecruiterEnquiriesTable enquiries={[]} isLoading={true} />);

    expect(screen.getByText('Loading recruiter enquiries...')).toBeTruthy();
  });

  it('shows empty state message when enquiries array is empty', () => {
    render(<RecruiterEnquiriesTable enquiries={[]} isLoading={false} />);

    expect(
      screen.getByText('No recruiter enquiries found matching your criteria.')
    ).toBeTruthy();
  });

  it('renders enquiries properly when provided', () => {
    const handleViewDetails = vi.fn();
    render(
      <RecruiterEnquiriesTable
        enquiries={[mockEnquiry]}
        totalItems={1}
        currentPage={1}
        rowsPerPage={10}
        onViewDetails={handleViewDetails}
      />
    );

    expect(screen.getByText('ENQ-001')).toBeTruthy();
    expect(screen.getByText('John Doe')).toBeTruthy();
    expect(screen.getByText('Acme Corp')).toBeTruthy();
    expect(screen.getByText('Job Posting')).toBeTruthy();

    const viewBtn = screen.getByText('View Details');
    fireEvent.click(viewBtn);
    expect(handleViewDetails).toHaveBeenCalledWith(mockEnquiry);
  });

  it('handles default props without crashing', () => {
    render(<RecruiterEnquiriesTable />);
    expect(
      screen.getByText('No recruiter enquiries found matching your criteria.')
    ).toBeTruthy();
  });
});
