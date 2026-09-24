import React from "react";
import InternshipCard from "./InternshipCard";

export default function InternshipListPanel({ items = [], selectedId, onSelect }) {
  const handleSelect = (id) => {
    if (onSelect) onSelect(id);
  };

  if (!Array.isArray(items)) return null;

  return (
    <div className="h-[300px] md:h-[350px] lg:h-[464px] overflow-y-auto overflow-x-hidden pr-1 space-y-3 min-w-0 bg-white rounded-lg p-3">
      {items.length === 0 && (
        <p className="text-sm text-gray-400 p-4">No internships match your search.</p>
      )}

      {items.map((item) => (
        <InternshipCard
          key={item.id}
          item={item}
          active={item.id === selectedId}
          onClick={() => handleSelect(item.id)}
        />
      ))}
    </div>
  );
}