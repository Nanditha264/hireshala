import React from 'react';
import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import { INITIAL_CONTACT_ENQUIRIES } from './data/contactUsData';

export default function ContactUsEnquiries() {
  return (
    <EnquiryModule
      title="Contact Us Enquiries"
      subtitle="Track and manage all enquiries received through the Contact Us page."
      initialData={INITIAL_CONTACT_ENQUIRIES}
      categoryColumn={{ key: 'subject', label: 'Subject' }}
      exportFilename="contact_us_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
    />
  );
}
