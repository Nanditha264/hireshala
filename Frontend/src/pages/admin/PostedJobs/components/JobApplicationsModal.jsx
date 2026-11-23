import ApplicantsModal from '../../../../components/admin/common/ApplicantsModal';
import { getAdminJobApplicants } from '../../../../services/admin/admin-jobs';

export default function JobApplicationsModal({ isOpen, onClose, job }) {
  return (
    <ApplicantsModal
      isOpen={isOpen}
      onClose={onClose}
      entity={job}
      entityId={job?._id || job?.job_id || job?.id}
      fetcher={getAdminJobApplicants}
      title={job?.jobTitle || 'Job Title'}
      company={job?.company || 'Company'}
      emptyText="No candidates have applied to this job yet."
    />
  );
}
