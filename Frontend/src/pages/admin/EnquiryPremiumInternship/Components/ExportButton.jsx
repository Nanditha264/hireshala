import React from 'react';
import { Download } from 'lucide-react';

export default function ExportButton({ onExport }) {
  return (
    <button
      type="button"
      className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.75 text-[13.5px] font-semibold text-blue-600 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
      onClick={onExport}
    >
      <Download strokeWidth={2} className="h-4 w-4" />
      <span>Export</span>
    </button>
  );
}