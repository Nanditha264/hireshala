import { useState, useMemo, useCallback } from "react";

/**
 * Reusable client-side pagination hook designed to pair with CommonPagination.
 */
export function usePagination(items = [], initialRowsPerPage = 10) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const paginatedItems = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * rowsPerPage;
    return items.slice(startIndex, startIndex + rowsPerPage);
  }, [items, safeCurrentPage, rowsPerPage]);

  const handlePageChange = useCallback(
    (nextPage) => {
      const clamped = Math.min(Math.max(1, nextPage), totalPages);
      setCurrentPage(clamped);
    },
    [totalPages]
  );

  const handleRowsPerPageChange = useCallback((nextSize) => {
    setRowsPerPage(nextSize);
    setCurrentPage(1);
  }, []);

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    paginatedItems,
    currentPage: safeCurrentPage,
    totalPages,
    totalItems,
    rowsPerPage,
    setCurrentPage: handlePageChange,
    setRowsPerPage: handleRowsPerPageChange,
    resetPage,
  };
}

