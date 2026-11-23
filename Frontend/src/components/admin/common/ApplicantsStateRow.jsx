/**
 * Single table row shown in an admin Applications popup instead of applicants:
 * loading, a load error (with Retry), or an empty / no-match message.
 */
export default function ApplicantsStateRow({
  isLoading,
  error,
  onRetry,
  hasApplicants,
  emptyText,
  colSpan = 8,
}) {
  let content;

  if (isLoading) {
    content = "Loading applicants...";
  } else if (error) {
    content = (
      <span role="alert">
        {error}{" "}
        <button type="button" onClick={onRetry} className="text-blue-600 underline cursor-pointer">
          Retry
        </button>
      </span>
    );
  } else {
    content = hasApplicants
      ? "No candidate applications found matching your criteria."
      : emptyText;
  }

  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-8 text-center text-slate-400 text-xs font-normal">
        {content}
      </td>
    </tr>
  );
}
