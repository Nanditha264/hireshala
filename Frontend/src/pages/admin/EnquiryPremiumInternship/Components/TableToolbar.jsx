import React from 'react';
import SearchInput from './SearchInput.jsx';
import StatusFilterDropdown from './StatusFilterDropdown.jsx';
import ExportButton from './ExportButton.jsx';

const statusOptions = ['All', 'Pending', 'Resolved', 'Rejected'];

export default function TableToolbar({
  searchTerm,
  onSearchChange,
  statusValue,
  onStatusChange,
  onExport,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
      <SearchInput
        value={searchTerm}
        onChange={onSearchChange}
        placeholder="Search by company name, Location, Display...."
      />
      <div className="flex shrink-0 items-center gap-3 max-sm:justify-between">
        <StatusFilterDropdown
          value={statusValue}
          onChange={onStatusChange}
          options={statusOptions}
        />
        <ExportButton onExport={onExport} />
      </div>
    </div>
  );
}