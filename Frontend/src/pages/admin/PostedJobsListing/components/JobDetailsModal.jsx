import ViewJobModal from './ViewJobModal';

export default function JobDetailsModal(props) {
  // Map job and isLive to ViewJobModal props
  return (
    <ViewJobModal
      isOpen={props.isOpen !== undefined ? props.isOpen : !!props.job}
      onClose={props.onClose}
      job={props.job}
      onStatusChange={props.onStatusChange}
      onOpenApplications={props.onOpenApplications}
    />
  );
}
