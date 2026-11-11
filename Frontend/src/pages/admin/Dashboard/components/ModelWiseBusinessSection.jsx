import { memo } from "react";
import { SectionHeader, DashboardIcon } from "./DashboardPrimitives";
import { MODEL_WISE_BUSINESS_CARDS } from "../data/masterDashboardData";

const BusinessModelCard = memo(function BusinessModelCard({ card }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:border-slate-300/80 transition-colors flex flex-col">
      {/* Card Header */}
      <div className="flex items-start gap-2.5 mb-4">
        <DashboardIcon name={card.icon} tone="blue" size={15} />
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-slate-800 leading-snug">
            {card.title}
          </h3>
          <p className="text-[11px] font-normal text-slate-400 mt-0.5 leading-snug">
            {card.subtitle}
          </p>
        </div>
      </div>

      {/* 2x2 Metrics */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-3.5">
        {card.metrics.map((metric) => (
          <div key={metric.label} className="min-w-0">
            <div className="text-[11px] font-normal text-slate-500 leading-snug">
              {metric.label}
            </div>
            <div className="text-[16px] sm:text-[17px] font-semibold text-slate-800 tracking-tight mt-0.5 tabular-nums">
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* Free-Plan Rules Box */}
      {card.rulesBox && (
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 px-3.5 py-2.5 mb-3.5">
          <div className="text-[11px] font-semibold text-slate-700 mb-1">
            {card.rulesBox.title}
          </div>
          <ul className="space-y-0.5 text-[10.5px] font-normal text-slate-500 leading-relaxed">
            {card.rulesBox.items.map((rule) => (
              <li key={rule} className="flex items-start gap-1.5">
                <span className="text-slate-400 select-none">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Revenue Metric */}
      {card.revenue && (
        <div className="mb-3.5 pt-0.5">
          <div className="text-[11px] font-normal text-slate-500">
            {card.revenue.label}
          </div>
          <div className="text-[16px] sm:text-[17px] font-semibold text-slate-800 tracking-tight mt-0.5 tabular-nums">
            {card.revenue.value}
          </div>
        </div>
      )}

      {/* Footer Note */}
      {(card.footer || card.footerSegments) && (
        <p className="mt-auto pt-3 border-t border-slate-100 text-[10.5px] font-normal text-slate-400 leading-relaxed">
          {card.footerSegments
            ? card.footerSegments.map((seg) => (
                <span key={seg.label}>
                  <span className="font-medium text-slate-600">
                    {seg.label}
                  </span>
                  {seg.text}
                </span>
              ))
            : card.footer}
        </p>
      )}
    </div>
  );
});

function ModelWiseBusinessSection() {
  return (
    <section className="space-y-3.5">
      <SectionHeader
        title="Model-wise Business Overview"
        subtitle="Usage, customer activity and collected revenue across six business models"
        rightText="Revenue includes successful / collected payments only"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {MODEL_WISE_BUSINESS_CARDS.map((card) => (
          <BusinessModelCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

export default memo(ModelWiseBusinessSection);
