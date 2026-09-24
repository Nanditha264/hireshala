import React from "react";
import { ShieldCheck, Smartphone } from "lucide-react";

const SecuritySettingsCard = ({ is2FAEnabled, onToggle2FA }) => {
  return (
    <div id="security-settings-card" className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-4 sm:p-6 md:p-7">
      {/* Header */}
      <div className="flex items-start justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <div
            className="w-[36px] h-[36px] sm:w-[48px] sm:h-[48px] rounded-[8px] bg-[#DCE9FF] text-[#001D54] flex items-center justify-center shrink-0"
            style={{ borderRadius: "8px", backgroundColor: "#DCE9FF" }}
          >
            <ShieldCheck
              className="stroke-[2.2] text-[#001D54] w-5 h-5 sm:w-[25.13px] sm:h-[25px]"
              style={{ color: "#001D54" }}
            />
          </div>
          <div>
            <h2
              className="font-inter font-semibold text-[16px] sm:text-[20px] leading-[22px] sm:leading-[28px] tracking-normal text-[#001D54]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: "#001D54" }}
            >
              Security Settings
            </h2>
            <p
              className="font-inter font-normal text-[12px] sm:text-[16px] leading-[16px] sm:leading-[20px] tracking-normal text-[#64748B] mt-0.5"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              Configure authentication requirements and monitor active login sessions.
            </p>
          </div>
        </div>
      </div>

      {/* Inner 2FA Box */}
      <div className="border-2 border-[#C6C6CD] rounded-xl p-3.5 sm:p-5 bg-white">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2.5 sm:gap-3.5">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#003896] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Smartphone className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3
                className="font-inter font-semibold text-[15px] sm:text-[20px] leading-[20px] sm:leading-[28px] tracking-normal text-[#001D54]"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: "#001D54" }}
              >
                Two-Factor Authentication (2FA)
              </h3>
              <p
                className="font-inter font-normal text-[12px] sm:text-[16px] leading-[16px] sm:leading-[20px] tracking-normal text-[#45464D] mt-0.5"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, color: "#45464D" }}
              >
                Require TOTP authenticator code on admin logins.
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <button
            type="button"
            onClick={onToggle2FA}
            className={`w-11 h-6 sm:w-12 sm:h-6 rounded-full transition-colors relative focus:outline-none cursor-pointer shrink-0 ${
              is2FAEnabled ? "bg-[#2563EB]" : "bg-[#CBD5E1]"
            }`}
          >
            <span
              className={`block w-4 h-4 bg-white rounded-full transition-transform transform absolute top-1 ${
                is2FAEnabled ? "left-6 sm:left-7" : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="border-b border-[#E2E8F0] my-3 sm:my-4" />

      {/* Status Badge */}
        <div>
          <span
            className="inline-flex items-center justify-center px-2.5 sm:px-[16px] py-[4px] sm:py-[8px] h-[26px] sm:h-[32px] rounded-[6px] sm:rounded-[8px] bg-[#6FFBBE] text-[#009668] shrink-0 font-inter font-bold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] tracking-normal uppercase"
            style={{
              backgroundColor: "#6FFBBE",
              color: "#009668",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
            }}
          >
            <span>STATUS: ENFORCED (ACTIVE)</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettingsCard;
