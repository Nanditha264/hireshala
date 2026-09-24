import React, { forwardRef } from "react";

const Input = forwardRef(({
  label,
  error,
  icon: IconComponent,
  type = "text",
  name,
  className = "",
  labelClassName = "",
  labelStyle = {},
  textarea = false,
  rows = "3.5",
  ...props
}, ref) => {
  return (
    <div className="w-full text-left">
      {label && (
        <label className={`block text-sm font-semibold text-[#344054] mb-2 font-sans tracking-normal ${labelClassName}`} style={labelStyle}>
          {label}
        </label>
      )}
      <div className="relative">
        {IconComponent && (
          <span className={`absolute left-3.5 ${textarea ? "top-3.5" : "top-1/2 -translate-y-1/2"} text-slate-400`}>
            {React.isValidElement(IconComponent) ? IconComponent : <IconComponent className="w-[18px] h-[18px]" />}
          </span>
        )}
        
        {textarea ? (
          <textarea
            ref={ref}
            name={name}
            rows={rows}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-sans tracking-normal focus:bg-white focus:outline-none focus:ring-2 transition-all resize-none ${
              error
                ? "border-red-400 focus:ring-red-500 bg-red-50/10 text-slate-800"
                : "border-slate-200 bg-slate-50 focus:ring-[#012C95]"
            } ${className}`}
            {...props}
          />
        ) : (
          <input
            ref={ref}
            type={type}
            name={name}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 text-sm font-sans tracking-normal focus:bg-white focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
              error
                ? "border-red-400 focus:ring-red-500 bg-red-50/10"
                : "border-slate-200 focus:ring-[#012C95]"
            } ${className}`}
            {...props}
          />
        )}
      </div>
      {error && (
        <span className="text-xs text-red-500 mt-1.5 block font-sans font-medium">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
