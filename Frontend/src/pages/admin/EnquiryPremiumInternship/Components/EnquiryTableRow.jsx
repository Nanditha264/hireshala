import React from 'react';
import StatusBadge from './StatusBadge.jsx';
import ViewButton from '../../../../components/admin/common/ViewButton';

export default function EnquiryTableRow({ enquiry, onViewProfile }) {
  return (
    <tr className="hover:bg-gray-50/50 transition-colors">
      <td className="py-4 pl-6 pr-2 align-middle text-sm font-normal text-gray-600 truncate">
        {enquiry.sNo}
      </td>
      <td className="py-4 px-3 align-middle text-sm font-bold text-gray-900 truncate">
        {enquiry.name}
      </td>
      <td className="py-4 px-3 align-middle text-sm font-normal text-gray-600 truncate">
        {enquiry.email}
      </td>
      <td className="py-4 px-3 align-middle text-sm font-normal text-gray-600 truncate">
        {enquiry.whatsapp}
      </td>
      <td className="py-4 px-3 align-middle text-sm truncate">
        <StatusBadge status={enquiry.status} />
      </td>
      <td className="py-4 pl-3 pr-6 align-middle text-right whitespace-nowrap">
        <ViewButton onClick={() => onViewProfile(enquiry)} label="View Profile" />
      </td>
    </tr>
  );
}