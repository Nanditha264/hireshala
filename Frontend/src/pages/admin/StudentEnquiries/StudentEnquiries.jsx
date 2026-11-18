import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import EnquiryModule from '../../../components/admin/enquiry/EnquiryModule';
import { INITIAL_CONTACT_ENQUIRIES } from './data/contactUsData';
import {
  getContactUsEnquiries,
  updateContactUsEnquiryStatus,
} from '../../../services/admin/contactUsEnquiryService';

const formatEnquiryDate = (dateString) => {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return dateString;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const day = String(d.getDate()).padStart(2, '0');
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours || 12;
    const formattedHours = String(hours).padStart(2, '0');
    return `${day} ${month} ${year}, ${formattedHours}:${minutes} ${ampm}`;
  } catch {
    return dateString;
  }
};

const mapBackendToEnquiry = (item, index) => {
  const isResolved = item.status === 'RESOLVED' || item.status === 'CLOSED';
  return {
    id: item._id || item.enquiryId || index + 1,
    sNo: index + 1,
    uniqueId: item.enquiryId || `CLT${500123 + index}`,
    name: item.fullName || 'Anonymous',
    email: item.email || '—',
    mobile: item.whatsappNumber || '',
    whatsapp: item.whatsappNumber || '',
    subject: item.supportSubject || item.querySummary || 'General Inquiry',
    enquiryDate: item.createdAt ? formatEnquiryDate(item.createdAt) : '—',
    rawDate: item.createdAt ? item.createdAt.split('T')[0] : '',
    status: isResolved ? 'Resolved' : 'Pending',
    description: item.messageDescription || item.querySummary || 'No description provided.',
    _raw: item,
  };
};

export default function ContactUsEnquiries() {
  const [data, setData] = useState(INITIAL_CONTACT_ENQUIRIES);

  useEffect(() => {
    let isMounted = true;

    const loadEnquiries = async () => {
      try {
        const res = await getContactUsEnquiries({ limit: 100 });
        if (!isMounted) return;

        if (!res?.success) {
          setData(INITIAL_CONTACT_ENQUIRIES);
          return;
        }
        const enquiriesList = res?.data?.data?.enquiries || res?.data?.enquiries;

        if (Array.isArray(enquiriesList) && enquiriesList.length > 0) {
          const formatted = enquiriesList.map((item, index) =>
            mapBackendToEnquiry(item, index)
          );
          setData(formatted);
        } else {
          // Fallback to initial mock data if database is empty
          setData(INITIAL_CONTACT_ENQUIRIES);
        }
      } catch (err) {
        console.warn('Could not fetch contact us enquiries from API, using fallback data:', err);
        if (isMounted) {
          setData(INITIAL_CONTACT_ENQUIRIES);
        }
      }
    };

    void loadEnquiries();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    const item = data.find((e) => e.id === id);
    const backendStatus = newStatus === 'Resolved' ? 'RESOLVED' : 'PENDING';

    if (item?.uniqueId) {
      try {
        const res = await updateContactUsEnquiryStatus(item.uniqueId, backendStatus);
        if (res?.success) {
          toast.success(`Enquiry status updated to ${newStatus}`);
        }
      } catch (err) {
        console.error('Failed to update enquiry status in backend:', err);
      }
    }
  };

  const moduleKey = useMemo(
    () => data.map((item) => item.id).join(',') || 'empty',
    [data]
  );

  return (
    <EnquiryModule
      key={moduleKey}
      initialData={data}
      categoryColumn={{ key: 'subject', label: 'Subject' }}
      exportFilename="contact_us_enquiries"
      searchPlaceholder="Search by name, ID, email or mobile..."
      onStatusChange={handleStatusChange}
    />
  );
}
