import React from 'react';

const ViewButton = ({
  onClick,
  label = "View",
  className = "",
  style,
  disabled = false,
  icon: Icon = null,
  children,
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        background: 'linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)',
        ...style,
      }}
      className={`text-white px-5 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-90 active:scale-95 min-w-[76px] cursor-pointer shadow-xs inline-flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children || label}
    </button>
  );
};

export default ViewButton;