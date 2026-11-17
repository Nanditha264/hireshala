import { useEffect, useMemo, useState } from 'react';
import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import PrivateApi from '../../../utils/privateApi';

const ENQUIRIES_ENDPOINT = '/admin/premium-management/enquiries/corporate-launchpad';
const LOAD_ERROR_MESSAGE = 'Unable to load Corporate Launchpad enquiries.';
const CATEGORY_COLUMN = { key: 'topic', label: 'Topic' };
const DATE_FORMAT = { dateStyle: 'medium', timeStyle: 'short' };

const displayStatus = (status) => (
  ['RESOLVED', 'CLOSED'].includes(status) ? 'Resolved' : 'Pending'
);

const displayTopic = (topic) => String(topic || '')
  .split('_')
  .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
  .join(' ');

const formatEnquiries = (enquiries) => enquiries.map((enquiry, index) => {
  const createdAt = enquiry.createdAt ? new Date(enquiry.createdAt) : null;

  return {
    id: enquiry._id,
    sNo: index + 1,
    uniqueId: `CLP-${String(enquiry._id).slice(-6).toUpperCase()}`,
    name: enquiry.fullName,
    email: enquiry.email,
    mobile: enquiry.mobileNumber,
    topic: displayTopic(enquiry.topic),
    enquiryDate: createdAt
      ? createdAt.toLocaleString('en-IN', DATE_FORMAT)
      : '—',
    rawDate: createdAt ? createdAt.toISOString().slice(0, 10) : '',
    status: displayStatus(enquiry.status),
    description: enquiry.question,
  };
});

export default function CorporateLaunchpad() {
  const [enquiries, setEnquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadEnquiries = async () => {
      try {
        const response = await PrivateApi.get(ENQUIRIES_ENDPOINT, {
          params: { page: 1, limit: 100 },
        });
        const records = response.data?.data?.enquiries || [];

        if (isMounted) setEnquiries(formatEnquiries(records));
      } catch (error) {
        console.error(LOAD_ERROR_MESSAGE, error);
        if (isMounted) setLoadError(LOAD_ERROR_MESSAGE);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void loadEnquiries();
    return () => { isMounted = false; };
  }, []);

  const moduleKey = useMemo(
    () => enquiries.map((enquiry) => enquiry.id).join(',') || 'empty',
    [enquiries],
  );

  if (isLoading) {
    return <p className="p-6 text-sm text-slate-500">Loading Corporate Launchpad enquiries…</p>;
  }

  if (loadError) {
    return <p className="p-6 text-sm text-red-600">{loadError}</p>;
  }

  return (
    <EnquiryModule
      key={moduleKey}
      initialData={enquiries}
      categoryColumn={CATEGORY_COLUMN}
      exportFilename="corporate_launchpad_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
    />
  );
}
