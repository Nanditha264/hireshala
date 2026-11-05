import React, { useEffect, useRef } from 'react';
import ModalHeader from './ModalHeader.jsx';
import ProfileSummary from './ProfileSummary.jsx';
import DetailField from './DetailField.jsx';
import DescriptionBox from './DescriptionBox.jsx';
import StatusActionButtons from './StatusActionButtons.jsx';

export default function EnquiryDetailsModal({ enquiry, onClose, onStatusChange }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialogNode = dialogRef.current;
    if (enquiry && dialogNode) {
      if (!dialogNode.open) {
        dialogNode.showModal();
      }
    } else if (dialogNode?.open) {
      dialogNode.close();
    }
  }, [enquiry]);

  if (!enquiry) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100vh-40px)] w-full max-w-[540px] p-0 overflow-hidden rounded-2xl border-none bg-transparent shadow-2xl backdrop:bg-slate-900/30"
    >
      <button
        type="button"
        aria-label="Close dialog backdrop"
        className="fixed inset-0 -z-10 h-full w-full cursor-default bg-transparent border-none outline-none"
        onClick={onClose}
      />

      <div className="relative flex flex-col gap-4 max-h-[85vh] w-full overflow-hidden bg-white p-6 rounded-2xl font-['Inter']">
        <ModalHeader title="Enquiry Details" onClose={onClose} />

        <div className="flex flex-col gap-4 overflow-y-auto flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pr-1">
          <ProfileSummary name={enquiry.name} email={enquiry.email} status={enquiry.status} />

          <div className="rounded-2xl border border-gray-100 bg-[#f8f9fc]/60 p-5 flex flex-col gap-3">
            <DetailField label="Unique ID" value={enquiry.uniqueId} />
            <DetailField label="Name" value={enquiry.name} />
            <DetailField label="Email" value={enquiry.email} />
            <DetailField label="Mobile No." value={enquiry.mobile || enquiry.whatsapp} />
            <DetailField label="Internship Profile" value={enquiry.internshipProfile} />
            <DetailField label="Enquiry Date" value={enquiry.enquiryDate} />
            <DescriptionBox label="Description" text={enquiry.description} />
          </div>
        </div>

        <div className="pt-2 border-t border-gray-100 shrink-0">
          <StatusActionButtons
            activeStatus={enquiry.status}
            onSelect={(status) => onStatusChange(enquiry.id, status)}
          />
        </div>
      </div>
    </dialog>
  );
}