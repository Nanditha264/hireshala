import React from "react";
import InternshipCard from "./InternshipCard";

export default function InternshipListPanel({ items = [], selectedId, onSelect }) {
  const handleSelect = (id) => {
    if (onSelect) onSelect(id);
  };

  if (!Array.isArray(items)) return null;

  return (
    <div className="flex flex-col gap-2.5 w-full lg:h-full lg:min-h-0">
      <div className="flex items-center justify-between px-1 text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0">
        <span>Opportunities ({items.length})</span>
      </div>

      <div className="h-[calc(100vh-210px)] lg:h-full lg:flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-1.5 space-y-3 min-w-0">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center shadow-xs">
            <p className="text-sm font-semibold text-slate-600">No opportunities match your search.</p>
            <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or search keywords.</p>
          </div>
        ) : (
          items.map((item) => (
            <InternshipCard
              key={item.id || item._id}
              item={item}
              active={
                String(item.id || item._id || "") === String(selectedId || "") ||
                (Boolean(item.slug) && String(item.slug) === String(selectedId || ""))
              }
              onClick={() => handleSelect(item.id || item._id)}
            />
          ))
        )}
      </div>
    </div>
  );
}