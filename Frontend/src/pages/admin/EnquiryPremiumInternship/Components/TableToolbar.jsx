import SearchInput from './SearchInput.jsx';
import StatusFilterDropdown from '../../../../components/admin/common/StatusFilterDropdown';
import ExportButton from './ExportButton.jsx';

const statusOptions = [
  { label: 'ALL', value: 'All', color: 'text-[#18253A]' },
  { label: 'Pending', value: 'Pending', color: 'text-[#EA580C]' },
  { label: 'Resolved', value: 'Resolved', color: 'text-[#16A34A]' },
  { label: 'Rejected', value: 'Rejected', color: 'text-[#DC2626]' },
];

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
      <div className="flex shrink-0 h-full items-center gap-3 max-sm:justify-between">
        <StatusFilterDropdown
          value={statusValue}
          onChange={onStatusChange}
          options={statusOptions}
          allLabel="Status"
        />
        <ExportButton onExport={onExport} />
      </div>
    </div>
  );
}