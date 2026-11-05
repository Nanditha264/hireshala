import React from 'react';
import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import { INITIAL_LAUNCHPAD_ENQUIRIES } from './data/launchpadData';

export default function CorporateLaunchpad() {
  return (
    <EnquiryModule
      title="Corporate Launchpad Enquiries"
      subtitle="Track and manage all enquiries received for the Corporate Launchpad Program."
      initialData={INITIAL_LAUNCHPAD_ENQUIRIES}
      categoryColumn={{ key: 'topic', label: 'Topic' }}
      exportFilename="corporate_launchpad_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
    />
  );
}
