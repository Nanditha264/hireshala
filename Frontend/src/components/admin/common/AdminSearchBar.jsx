import React from 'react';
import { Search, X } from 'lucide-react';

const AdminSearchBar = ({
  value = '',
  onChange,
  onClear,
  placeholder = 'Search...',
  className = '',
  inputClassName = '',
  disabled = false,
  ...props
}) => {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: '' } });
    }
  };

  return (
    <div className={`relative flex items-center h-9 w-full bg-white border border-slate-200/90 rounded-xl shadow-2xs focus-within:ring-2 focus-within:ring-[#005DF6]/15 focus-within:border-[#005DF6] transition-all ${className}`}>
      <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-3 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full h-full bg-transparent border-none outline-none pl-2 pr-8 text-xs text-slate-700 placeholder-slate-400 font-normal ${inputClassName}`}
        {...props}
      />
      {value ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      ) : null}
    </div>
  );
};

export default AdminSearchBar;
