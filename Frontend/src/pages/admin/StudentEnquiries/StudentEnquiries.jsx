import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import { INITIAL_CONTACT_ENQUIRIES } from './data/contactUsData';

export default function ContactUsEnquiries() {
  return (
    <EnquiryModule
      initialData={INITIAL_CONTACT_ENQUIRIES}
      categoryColumn={{ key: 'subject', label: 'Subject' }}
      exportFilename="contact_us_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
    />
  );
}
