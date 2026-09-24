import React from 'react';
import { X } from 'lucide-react';

export default function ModalHeader({ title, onClose }) {
  return (
    <div className="flex items-center justify-between pb-3 border-b border-gray-100">
      <h2 id="enquiry-modal-title" className="text-xl font-bold text-gray-900">{title}</h2>
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-50"
        onClick={onClose}
        aria-label="Close"
      >
        <X strokeWidth={2} className="h-4 w-4" />
      </button>
    </div>
  );
}