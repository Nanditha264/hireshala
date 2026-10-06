import AdminStatCard from '../../../../components/admin/common/AdminStatCard';

const toneStyles = {
  primary: {
    iconBg: 'bg-[#EEF2FF]',
    iconColor: 'text-[#002068]',
    valColor: 'text-[#002068]',
  },
  warning: {
    iconBg: 'bg-[#FFF7ED]',
    iconColor: 'text-[#EA580C]',
    valColor: 'text-[#D97706]',
  },
  info: {
    iconBg: 'bg-[#EFF6FF]',
    iconColor: 'text-[#2563EB]',
    valColor: 'text-[#2563EB]',
  },
  success: {
    iconBg: 'bg-[#ECFDF5]',
    iconColor: 'text-[#16A34A]',
    valColor: 'text-[#16A34A]',
  },
};

export default function StatCard({ icon, label, value, tone = 'primary' }) {
  const currentTone = toneStyles[tone] || toneStyles.primary;

  return (
    <AdminStatCard
      label={label}
      value={value}
      icon={<div className={`w-5 h-5 ${currentTone.iconColor} flex items-center justify-center`}>{icon}</div>}
      iconBg={currentTone.iconBg}
      valColor={currentTone.valColor}
    />
  );
}