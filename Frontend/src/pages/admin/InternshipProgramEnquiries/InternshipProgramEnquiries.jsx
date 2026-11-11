import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import { INITIAL_ENQUIRIES } from './Components/data';

export default function EnquiryPage() {
  return (
    <EnquiryModule
      initialData={INITIAL_ENQUIRIES}
      categoryColumn={{ key: 'internshipProfile', label: 'Internship Profile' }}
      exportFilename="internship_program_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
    />
  );
}