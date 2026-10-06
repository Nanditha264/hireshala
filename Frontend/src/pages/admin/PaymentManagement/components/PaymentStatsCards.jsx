import React from "react";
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
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5 mb-6">
      {statsData.map((item) => {
        const IconComponent = iconMap[item.icon] || FileText;
        return (
          <div
            key={item.id}
            className="w-full min-h-[84px] sm:h-[94px] bg-white rounded-[14px] sm:rounded-[16px] p-2.5 sm:px-4 sm:py-3 shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.05),0px_4px_6px_-1px_rgba(0,0,0,0.05)] border border-slate-100/60 flex items-center gap-2 sm:gap-3.5 hover:border-blue-500 hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            {/* Left Icon Container */}
            <div
              className={`w-9 h-9 sm:w-12 sm:h-12 rounded-[10px] sm:rounded-[12px] flex items-center justify-center flex-shrink-0 ${item.bgColor} ${item.iconColor}`}
            >
              <IconComponent className="w-4 h-4 sm:w-6 sm:h-6 stroke-[2.2]" />
            </div>

            {/* Right Text Block */}
            <div className="flex flex-col justify-center min-w-0 flex-1 h-full font-['Inter']">
              {/* Label: Exact 2-column mobile layout styling */}
              <span className="text-[9px] sm:text-[10px] font-bold text-[#8A99AD] uppercase tracking-[0.3px] sm:tracking-[0.5px] leading-[1.2] whitespace-pre-line block">
                {item.label}
              </span>

              {/* Value: Exact 2-column mobile layout styling */}
              <span className="text-base sm:text-[24px] font-extrabold text-[#1E293B] tracking-tight mt-0.5 sm:mt-1 leading-none block">
                {item.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PaymentStatsCards;
