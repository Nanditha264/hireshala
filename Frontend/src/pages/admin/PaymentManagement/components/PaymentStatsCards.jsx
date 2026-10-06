import {
  FileText,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  Briefcase,
  Award,
  GraduationCap,
} from "lucide-react";
import { initialStatsData } from "../data/mockPaymentData";
import AdminStatCard from "../../../../components/admin/common/AdminStatCard";

const iconMap = {
  FileText: FileText,
  DollarSign: DollarSign,
  Users: Users,
  TrendingUp: TrendingUp,
  Clock: Clock,
  Briefcase: Briefcase,
  Award: Award,
  GraduationCap: GraduationCap,
};

const PaymentStatsCards = ({ statsData = initialStatsData }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 mb-6">
      {statsData.map((item) => (
        <AdminStatCard
          key={item.id}
          label={item.label}
          value={item.value}
          icon={iconMap[item.icon] || FileText}
          bgColor={item.bgColor}
          iconColor={item.iconColor}
          valueColor={item.iconColor}
        />
      ))}
    </div>
  );
};

export default PaymentStatsCards;
