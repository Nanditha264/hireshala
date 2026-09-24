import React from 'react';
import { FileText } from 'lucide-react';

export default function DescriptionBox({ label, text = 'my problem was resloved' }) {
  const wordCount = text ? text.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="flex flex-col gap-2 pt-1">
      <span className="text-sm font-medium text-gray-400">{label}</span>
      <div className="relative rounded-xl border border-gray-100 bg-[#f0f3f8]/70 p-4 pl-10 pb-8 min-h-[90px]">
        <FileText className="absolute top-4 left-3.5 h-4 w-4 text-gray-400" />
        <p className="text-xs font-normal text-gray-500 m-0">{text}</p>
        <span className="absolute bottom-2.5 right-4 text-[10px] font-semibold tracking-wider text-gray-400 uppercase">
          {wordCount} / 500 WORDS
        </span>
      </div>
    </div>
  );
}