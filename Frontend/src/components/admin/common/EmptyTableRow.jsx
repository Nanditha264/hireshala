/**
 * Full-width empty or loading state row for admin data tables.
 */
export default function EmptyTableRow({ colSpan, isLoading, loadingText, emptyText }) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="px-4 py-12 text-center text-slate-400 text-xs font-normal"
      >
        {isLoading ? loadingText : emptyText}
      </td>
    </tr>
  );
}
