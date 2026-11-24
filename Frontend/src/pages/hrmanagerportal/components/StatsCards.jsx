import { ArrowUpRight, FileText, CheckCircle2, Clock } from 'lucide-react';

export default function StatsCards({ metrics = {}, reportPeriod = 'This month' }) {
  const cards = [
    {
      id: 'today',
      title: 'Applications Today',
      value: metrics?.appsToday ?? 0,
      subtitle: 'Applications received today',
      icon: ArrowUpRight,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'period',
      title: 'Applications in Period',
      value: metrics?.appsPeriod ?? 0,
      subtitle: `${metrics?.percentage ?? 0}% of ${metrics?.combinedTarget ?? 0} combined target applications · ${reportPeriod}`,
      icon: FileText,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'interviews',
      title: 'Interviews Done',
      value: metrics?.interviewsDone ?? 0,
      subtitle: 'Completed interviews this month',
      icon: CheckCircle2,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'pending',
      title: 'Pending Interviews',
      value: metrics?.pendingInterviews ?? 0,
      subtitle: 'Awaiting interview completion',
      icon: Clock,
      iconBg: 'bg-blue-50 text-blue-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="bg-white border border-slate-200/80 rounded-2xl p-4.5 shadow-xs flex flex-col justify-between hover:border-slate-300/90 transition-colors"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">{card.title}</p>
              <div className={`p-1.5 rounded-lg ${card.iconBg}`}>
                <Icon size={15} />
              </div>
            </div>
            <div className="mt-2.5">
              <p className="text-2xl font-semibold text-slate-900 tracking-tight">{card.value}</p>
              <p className="text-[11px] text-slate-400 mt-1 font-normal leading-normal">
                {card.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

