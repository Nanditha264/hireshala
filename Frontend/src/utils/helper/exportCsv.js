/**
 * Escape a single CSV cell per RFC 4180.
 */
function escapeCsvCell(value) {
  if (value === null || value === undefined) return '""';
  const str = String(value);
  const escaped = str.replace(/"/g, '""');
  return `"${escaped}"`;
}

/**
 * Download an array of rows as a UTF-8 CSV file.
 *
 * @param {string} filename - Output filename (with or without .csv extension)
 * @param {string[]} headers - Column headers
 * @param {Array<Array<unknown>>} rows - Row values matching headers
 */
export function exportToCsv(filename, headers = [], rows = []) {
  const safeName = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  const csvLines = [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((row) => row.map(escapeCsvCell).join(",")),
  ];

  const blob = new Blob([csvLines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", safeName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default exportToCsv;

