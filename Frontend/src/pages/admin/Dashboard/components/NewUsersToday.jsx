import React, { memo } from "react";

const USERS_TODAY = [
  {
    id: 1,
    label: "Students",
    value: 862,
    color: "#3938C9",
  },
  {
    id: 2,
    label: "Company",
    value: 248,
    color: "#8038C4",
  },
  {
    id: 3,
    label: "Recruiter",
    value: 136,
    color: "#FF8429",
  },
];

const NewUsersToday = () => {
  return (
    <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs font-['Inter',sans-serif]">
      <h2 className="mb-4 text-sm font-medium text-slate-800">
        New Users Today
      </h2>

      <div className="space-y-3.5">
        {USERS_TODAY.map((user) => (
          <div key={user.id} className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: user.color }} />
              <span className="truncate text-xs font-normal text-slate-600">
                {user.label}
              </span>
            </div>

            <span className="shrink-0 text-sm font-semibold tracking-tight text-slate-900">
              {user.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(NewUsersToday);