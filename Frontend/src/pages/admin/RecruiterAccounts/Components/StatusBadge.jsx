
function BaseBadge({ status }) {
  const norm = (status || '').toLowerCase();

  if (norm.includes('pending')) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#FFF8EE] text-[#B45309] border border-[#FDE68A]">
        Pending Verification
      </span>
    );
  }

  if (norm.includes('verified') || norm.includes('approved')) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
        Verified
      </span>
    );
  }

  if (norm.includes('incomplete')) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]">
        Incomplete Profile
      </span>
    );
  }

  if (norm.includes('rejected')) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]">
        Rejected
      </span>
    );
  }

  if (norm.includes('blacklist')) {
    return (
      <div className="flex flex-col items-start gap-0.5">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#FAF5FF] text-[#7E22CE] border border-[#E9D5FF]">
          Blacklist
        </span>
        <span className="text-[10px] text-slate-400 font-normal">Access blocked</span>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-slate-100 text-slate-700 border border-slate-200">
      {status}
    </span>
  );
}

export default function StatusBadge({ status, accessBlocked }) {
  const isBlacklisted = (status || '').toLowerCase().includes('blacklist');

  if (!accessBlocked || isBlacklisted) {
    return <BaseBadge status={status} />;
  }

  return (
    <div className="flex flex-col items-start gap-0.5">
      <BaseBadge status={status} />
      <span className="text-[10px] text-slate-400 font-normal">Access blocked</span>
    </div>
  );
}
