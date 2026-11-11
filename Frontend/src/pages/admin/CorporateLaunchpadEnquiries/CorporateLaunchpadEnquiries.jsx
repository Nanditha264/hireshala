import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import { INITIAL_LAUNCHPAD_ENQUIRIES } from './data/launchpadData';

export default function CorporateLaunchpad() {
  return (
    <EnquiryModule
      initialData={INITIAL_LAUNCHPAD_ENQUIRIES}
      categoryColumn={{ key: 'topic', label: 'Topic' }}
      exportFilename="corporate_launchpad_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
    />
  );
}
