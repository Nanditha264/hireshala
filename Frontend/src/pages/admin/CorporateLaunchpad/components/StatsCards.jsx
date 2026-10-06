import { UserPlus, Clock, CheckCircle2, UserCheck, Briefcase, FileText } from "lucide-react";
import AdminStatCard from "../../../../components/admin/common/AdminStatCard";

export default function StatsCards({ stats }) {
  const getIcon = (type) => {
    switch (type) {
      case "total":
      case "candidate":
        return <UserPlus className="w-5 h-5 text-[#002068]" />;
      case "companies":
        return <Briefcase className="w-5 h-5 text-[#0284C7]" />;
      case "pending":
        return <Clock className="w-5 h-5 text-[#EA580C]" />;
      case "resolved":
        return <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />;
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />;
      case "enrolled":
        return <UserCheck className="w-5 h-5 text-[#16A34A]" />;
      case "ongoing":
      case "running":
        return <FileText className="w-5 h-5 text-[#2563EB]" />;
      default:
        return <UserPlus className="w-5 h-5 text-[#002068]" />;
    }
  };

  const gridColsClass =
    stats.length === 5
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4"
      : "grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5";

  return (
    <div className={`grid ${gridColsClass}`}>
      {stats.map((stat) => (
        <AdminStatCard
          key={stat.id}
          title={stat.title}
          value={stat.value}
          icon={getIcon(stat.iconType)}
          iconBg={stat.iconBg}
          valueColor={stat.textColor}
        />
      ))}
    </div>
  );
}
