import {
    BriefcaseBusiness,
    GraduationCap,
    Building2,
    UserRoundCheck,
  } from "lucide-react";
  
  const PendingVerification = () => {
    const stats = [
      {
        label: "Jobs",
        value: 108,
        icon: BriefcaseBusiness,
        iconBg: "bg-blue-100",
        iconColor: "text-blue-600",
      },
      {
        label: "Internships",
        value: 156,
        icon: GraduationCap,
        iconBg: "bg-green-100",
        iconColor: "text-green-600",
      },
      {
        label: "Companies",
        value: 71,
        icon: Building2,
        iconBg: "bg-purple-100",
        iconColor: "text-purple-600",
      },
      {
        label: "Recruiters",
        value: 156,
        icon: UserRoundCheck,
        iconBg: "bg-red-100",
        iconColor: "text-red-500",
      },
    ];
  
    return (
      <div className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_4px_4px_0px_#00000040] mt-10">
        <h2 className="mb-5 text-[16px] font-medium text-[#0F172A]">
          Pending Verification
        </h2>
  
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
  const Icon = item.icon;

  return (
    <div
      key={item.label}
      className="relative flex items-center py-3 lg:py-0 gap-4 px-4"
    >
      {/* Vertical border exactly between two items */}
      {index < stats.length - 1 && (
        <span
          className="hidden md:block
            absolute
            right-0
            top-1/2
            h-12
            -translate-y-1/2
            border-r-2
            border-[#C1C3CA52]
          "
        />
      )}

      {/* Icon */}
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.iconBg}`}
      >
        <Icon
          size={25}
          strokeWidth={2}
          className={item.iconColor}
        />
      </div>

      {/* Content */}
      <div className="min-w-0">
        <p className="text-[15px] font-medium  text-[#7C8693]">
          {item.label}
        </p>

        <p className="text-[20px] font-semibold leading-7 text-[#0F172A]">
          {item.value}
        </p>
      </div>
    </div>
  );
})}
        </div>
      </div>
    );
  };
  
  export default PendingVerification;