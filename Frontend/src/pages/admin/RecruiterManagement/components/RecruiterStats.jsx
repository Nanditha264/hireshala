import {
  Users,
  Building2,
  BriefcaseBusiness,
} from "lucide-react";
import AdminStatCard from "../../../../components/admin/common/AdminStatCard";

const recruiterStats = [
  {
    id: 1,
    title: "Total Recruiters",
    value: 248,
    icon: Users,
    iconBg: "bg-[#F8E8FF]",
    iconColor: "text-[#8B20C9]",
  },
  {
    id: 2,
    title: "Managed Hiring",
    value: 96,
    icon: Building2,
    iconBg: "bg-[#FFF5E5]",
    iconColor: "text-[#E39A00]",
  },
  {
    id: 3,
    title: "Direct Posting",
    value: 54,
    icon: BriefcaseBusiness,
    iconBg: "bg-[#EAF2FF]",
    iconColor: "text-[#1749A5]",
  },
];

const RecruiterStats = ({ stats = recruiterStats }) => {
  return (
    <div className="grid w-full grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-5">
      {stats.map((item) => (
        <AdminStatCard
          key={item.id}
          title={item.title}
          value={item.value}
          icon={item.icon}
          iconBg={item.iconBg}
          iconColor={item.iconColor}
          valueColor={item.iconColor}
        />
      ))}
    </div>
  );
};

export default RecruiterStats;