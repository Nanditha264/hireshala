import React from "react";

export default function WorkmodePill({ mode = "" }) {
  return (
    <span className="text-xs px-2 py-1 bg-gray-200 rounded">
      {mode}
    </span>
  );
}//