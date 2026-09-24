import React from "react";
import { History, Laptop, Smartphone, Monitor, Trash2 } from "lucide-react";

const SubAdminSessionsCard = ({ sessions, onRevokeSession }) => {
  return (
    <div className="bg-white rounded-2xl border-2 border-[#C6C6CD] overflow-hidden shadow-xs">
      {/* Top Card Header */}
      <div
        className="bg-[#EFF4FF] px-2.5 sm:px-[24px] py-2 sm:py-[16px] min-h-[48px] sm:h-[61px] flex items-center justify-between border-b border-[#C6C6CD] gap-1.5 sm:gap-3.5"
        style={{
          backgroundColor: "#EFF4FF",
          borderBottomWidth: "1px",
          borderBottomColor: "#C6C6CD",
        }}
      >
        <div className="flex items-center gap-1.5 sm:gap-3.5 min-w-0">
          <History
            className="stroke-[2.2] text-[#001D54] shrink-0 w-3.5 h-3.5 sm:w-6 sm:h-6"
            style={{ color: "#001D54" }}
          />
          <h2
            className="font-inter font-semibold text-[11px] sm:text-[20px] leading-[15px] sm:leading-[28px] tracking-normal text-[#001D54] whitespace-nowrap truncate sm:whitespace-normal"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              color: "#001D54",
            }}
          >
            Sub-Admin Active Login Sessions
          </h2>
        </div>

        <span
          className="inline-flex items-center justify-center px-1.5 py-0.5 sm:px-4 sm:py-2 rounded-full bg-[#D8E2FF] text-[#004395] shrink-0 font-inter font-bold text-[8.5px] sm:text-[12px] leading-[11px] sm:leading-[16px] tracking-[0.3px] sm:tracking-[1.2px] uppercase whitespace-nowrap"
          style={{
            backgroundColor: "#D8E2FF",
            borderRadius: "9999px",
            color: "#004395",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
          }}
        >
          {sessions.length} SUB-ADMIN SESSIONS
        </span>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px] sm:min-w-[750px]">
          <thead>
            <tr className="bg-[#EBF3FF] border-b-2 border-[#C6C6CD] min-h-[48px] sm:h-[72px]">
              <th
                className="px-3 sm:px-6 py-2.5 sm:py-0 align-middle font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-[0.4px] text-[#45464D] uppercase whitespace-nowrap"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#45464D" }}
              >
                SUB-ADMIN
              </th>
              <th
                className="px-3 sm:px-6 py-2.5 sm:py-0 align-middle font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-[0.4px] text-[#45464D] uppercase whitespace-nowrap"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#45464D" }}
              >
                DEVICE &amp; BROWSER
              </th>
              <th
                className="px-3 sm:px-6 py-2.5 sm:py-0 align-middle font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-[0.4px] text-[#45464D] uppercase whitespace-nowrap"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#45464D" }}
              >
                IP ADDRESS
              </th>
              <th
                className="px-3 sm:px-6 py-2.5 sm:py-0 align-middle font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-[0.4px] text-[#45464D] uppercase whitespace-nowrap"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#45464D" }}
              >
                LOCATION
              </th>
              <th
                className="px-3 sm:px-6 py-2.5 sm:py-0 align-middle font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-[0.4px] text-[#45464D] uppercase whitespace-nowrap"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#45464D" }}
              >
                LAST ACTIVITY
              </th>
              <th
                className="px-3 sm:px-6 py-2.5 sm:py-0 align-middle text-right font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-[0.4px] text-[#45464D] uppercase whitespace-nowrap"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#45464D" }}
              >
                ACTION
              </th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-[#C6C6CD] bg-white">
            {sessions.map((sess) => {
              // Custom avatar backgrounds matching Figma design
              let avatarStyle = "bg-[#0058BE] text-white";
              if (sess.initial === "P") {
                avatarStyle = "bg-[#DCE9FF] text-[#004395]";
              } else if (sess.initial === "A") {
                avatarStyle = "bg-[#76777D] text-white";
              }

              return (
                <tr key={sess.id} className="hover:bg-gray-50/50 transition-colors py-3 sm:py-0 min-h-[72px] sm:h-[112.5px]">
                  {/* Sub-Admin */}
                  <td className="px-3 sm:px-6 py-3 sm:py-0 align-middle">
                    <div className="flex items-center gap-2.5 sm:gap-3.5">
                      <div
                        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${avatarStyle} flex items-center justify-center font-bold text-[13px] sm:text-[16px] shrink-0`}
                      >
                        {sess.initial}
                      </div>
                      <div>
                        <div
                          className="font-inter font-bold text-[13px] sm:text-[16px] leading-[18px] sm:leading-[24px] text-[#0B1C30] whitespace-nowrap"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#0B1C30" }}
                        >
                          {sess.name}
                        </div>
                        <div
                          className="font-inter font-normal text-[11px] sm:text-[14px] leading-[15px] sm:leading-[20px] text-[#45464D] whitespace-nowrap"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, color: "#45464D" }}
                        >
                          {sess.role}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Device & Browser */}
                  <td className="px-3 sm:px-6 py-3 sm:py-0 align-middle">
                    <div className="flex items-start gap-2 sm:gap-3">
                      {sess.deviceType === "laptop" ? (
                        <Laptop className="w-4 h-4 sm:w-5 sm:h-5 text-[#45464D] shrink-0 mt-0.5 stroke-[1.8]" />
                      ) : sess.deviceType === "mobile" ? (
                        <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-[#45464D] shrink-0 mt-0.5 stroke-[1.8]" />
                      ) : (
                        <Monitor className="w-4 h-4 sm:w-5 sm:h-5 text-[#45464D] shrink-0 mt-0.5 stroke-[1.8]" />
                      )}
                      <div>
                        <div
                          className="font-inter font-semibold text-[13px] sm:text-[16px] leading-[18px] sm:leading-[24px] text-[#0B1C30] whitespace-nowrap"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: "#0B1C30" }}
                        >
                          {sess.deviceName}
                        </div>
                        <div
                          className="font-inter font-normal text-[11px] sm:text-[14px] leading-[15px] sm:leading-[20px] text-[#45464D] whitespace-nowrap"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, color: "#45464D" }}
                        >
                          {sess.browser}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* IP Address */}
                  <td className="px-3 sm:px-6 py-3 sm:py-0 align-middle">
                    <div
                      className="font-mono font-normal text-[12px] sm:text-[15px] leading-[18px] sm:leading-[22px] text-[#45464D] whitespace-nowrap"
                      style={{ fontFamily: "'Liberation Mono', monospace", fontWeight: 400, color: "#45464D" }}
                    >
                      {sess.ip}
                    </div>
                  </td>

                  {/* Location */}
                  <td className="px-3 sm:px-6 py-3 sm:py-0 align-middle">
                    <div
                      className="font-inter font-normal text-[12px] sm:text-[15px] leading-[18px] sm:leading-[22px] text-[#45464D] whitespace-nowrap"
                      style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, color: "#45464D" }}
                    >
                      {sess.location}
                    </div>
                  </td>

                  {/* Last Activity */}
                  <td className="px-3 sm:px-6 py-3 sm:py-0 align-middle">
                    {sess.isActive ? (
                      <div
                        className="inline-flex items-center gap-1.5 font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-normal text-[#002113] uppercase whitespace-nowrap"
                        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: "#002113" }}
                      >
                        <span
                          className="w-[6px] h-[6px] sm:w-[8px] sm:h-[8px] rounded-full bg-[#4EDEA3] shrink-0"
                          style={{ borderRadius: "9999px", backgroundColor: "#4EDEA3" }}
                        />
                        <span>ACTIVE NOW</span>
                      </div>
                    ) : (
                      <div
                        className="font-inter font-normal text-[12px] sm:text-[15px] leading-[18px] sm:leading-[22px] text-[#45464D] whitespace-nowrap"
                        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, color: "#45464D" }}
                      >
                        {sess.lastActivity}
                      </div>
                    )}
                  </td>

                  {/* Action */}
                  <td className="px-3 sm:px-6 py-3 sm:py-0 text-right align-middle">
                    <button
                      type="button"
                      onClick={() => onRevokeSession(sess.id, sess.name)}
                      className="p-1 text-[#0B1C30] hover:text-[#DC2626] hover:bg-red-50 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center"
                      title="Revoke session"
                    >
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8] text-[#0B1C30] hover:text-[#DC2626]" style={{ color: "#0B1C30" }} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubAdminSessionsCard;
