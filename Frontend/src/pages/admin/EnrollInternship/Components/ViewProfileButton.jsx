import React from "react";
export default function ViewProfileButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        background: 'linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)',
      }}
      className=" hover:opacity-90 text-white text-xs font-semibold px-4 py-2 rounded-xl whitespace-nowrap shadow-md transition-all cursor-pointer"
    >
      View Profile
    </button>
  );
}