/**
 * Shared table header row for admin Posted Jobs and Posted Internships tables.
 */
export default function OpportunityTableHead({ columns }) {
  return (
    <thead>
      <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 select-none">
        {columns.map((col) => (
          <th key={col.key} className={col.className}>
            {col.label}
          </th>
        ))}
        <th className="px-3 py-3 text-center sticky right-0 bg-[#FAFBFD] border-l border-slate-200/70 text-slate-400 font-medium z-20 whitespace-nowrap min-w-[80px]">
          Action
        </th>
      </tr>
    </thead>
  );
}
