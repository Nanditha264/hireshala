import React from "react";
import Button from "../../../Common_ui/Button/Button";

export default function BackButton({ onClick }) {
  return (
    <div className="flex justify-start mb-2 sm:-ml-4 md:-ml-8">
      <Button
        variant="outline"
        onClick={onClick}
        className="flex items-center gap-2 px-5 py-2.5 !rounded-lg !text-[#0E6FFD] !border-[#0E6FFD]"
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="#0E6FFD" strokeWidth="2.5" className="w-4 h-4">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        }
      >
        Back
      </Button>
    </div>
  );
}