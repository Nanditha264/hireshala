import ApplicantsModal from '../../../../components/admin/common/ApplicantsModal';
import { getAdminInternshipApplicants } from '../../../../services/admin/admin-internships';

export default function ApplicationsModal({ isOpen, onClose, internship }) {
  return (
    <ApplicantsModal
      isOpen={isOpen}
      onClose={onClose}
      entity={internship}
      entityId={internship?.id || internship?._id}
      fetcher={getAdminInternshipApplicants}
      title={internship?.title || 'Internship'}
      company={internship?.company || ''}
      emptyText="No candidates have applied to this internship yet."
    />
  );
}
