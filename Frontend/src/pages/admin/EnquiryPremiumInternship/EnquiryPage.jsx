import React from 'react';
import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import { INITIAL_ENQUIRIES } from './Components/data';

export default function EnquiryPage() {
  return (
    <EnquiryModule
      title="Internship Program Enquiries"
      subtitle="Track and manage all enquiries received for the ₹10,000 Internship Program."
      initialData={INITIAL_ENQUIRIES}
      categoryColumn={{ key: 'internshipProfile', label: 'Internship Profile' }}
      exportFilename="internship_program_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
    />
  );
}