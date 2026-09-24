import React from "react";

const NewUsersToday = () => {
  const usersToday = [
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

  return (
    <div className="w-full lg:w-[300px] rounded-[20px] bg-white px-4 py-4 sm:px-5 sm:py-5 shadow-[0_4px_4px_0px_#00000040]">
      <h2 className="mb-5 text-[19px] sm:text-[20px] lg:text-[17px] font-medium text-[#111827]">
        New Users Today
      </h2>

      <div className="space-y-4 sm:space-y-5">
        {usersToday.map((user) => (
          <div key={user.id} className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full" style={{ backgroundColor: user.color }} />
              <span className="truncate text-[16px] sm:text-[18px] lg:text-[16px] font-normal text-[#17233A]">
                {user.label}
              </span>
            </div>

            <span className="shrink-0 text-[18px] sm:text-[19px] lg:text-[16px] font-bold text-[#102039]">
              {user.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewUsersToday;