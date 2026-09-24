import React from "react";

const SectionCard = ({ title, action, children }) => {
  return (
    <section className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
        <h2 className="text-[20px] font-semibold text-slate-800">{title}</h2>
        {action}
      </div>

      <div className="p-6">{children}</div>
    </section>
  );
};

export default SectionCard;
