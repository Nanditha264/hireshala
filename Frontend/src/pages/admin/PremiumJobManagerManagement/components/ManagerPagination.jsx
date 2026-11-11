import { CommonPagination } from "../../../../components/admin/common";

export default function ManagerPagination({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  pageSize = 5,
  onPageChange,
  onPageSizeChange,
}) {
  if (totalItems === 0) return null;

  return (
    <CommonPagination
      currentPage={currentPage}
      totalPages={totalPages}
      totalItems={totalItems}
      rowsPerPage={pageSize}
      onPageChange={onPageChange}
      onRowsPerPageChange={onPageSizeChange}
      pageSizeOptions={[5, 10, 25, 50]}
    />
  );
}
