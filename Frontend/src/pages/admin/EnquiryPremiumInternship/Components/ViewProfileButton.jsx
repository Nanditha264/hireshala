import React from 'react';

export default function ViewProfileButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        background: 'linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)',
      }}
      className="inline-flex items-center justify-center cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm transition-opacity duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
    >
      View Profile
    </button>
  );
}