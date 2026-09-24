import React from "react";

export default function OtpInputGroup({
  otp,
  inputRefs,
  handleChange,
  handleKeyDown,
  handlePaste,
  focusedIndex,
  setFocusedIndex,
  disabled = false,
  inputClassName,
  containerClassName = "flex items-center justify-center gap-2 sm:gap-3",
  ariaPrefix = "OTP digit",
}) {
  return (
    <div className={containerClassName} onPaste={handlePaste}>
      {otp.map((digit, idx) => {
        const isFocused = focusedIndex === idx;
        const defaultStyle = `h-[44px] w-[44px] sm:h-[54px] sm:w-[54px] rounded-[10px] border border-[#344054] text-center text-lg sm:text-xl font-bold outline-none transition-all duration-150 ${
          isFocused ? "shadow-[0_0_0_2px_rgba(21,94,239,0.2)] border-[#155EEF]" : ""
        }`;

        return (
          <input
            key={idx}
            id={`otp-${idx}`}
            ref={(el) => {
              if (inputRefs && inputRefs.current) {
                inputRefs.current[idx] = el;
              }
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onFocus={() => setFocusedIndex && setFocusedIndex(idx)}
            onBlur={() => setFocusedIndex && setFocusedIndex(-1)}
            disabled={disabled}
            aria-label={`${ariaPrefix} ${idx + 1}`}
            className={inputClassName || defaultStyle}
            style={{ background: "rgba(255, 255, 255, 1)" }}
          />
        );
      })}
    </div>
  );
}
