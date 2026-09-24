import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const StatusDropdown = ({
  label = "Status",
  options = [],
  value,
  onChange,
  width = "lg:w-[135px]",
  isOpen,
  onToggle,
}) => {
  const dropdownRef = useRef(null);

  const selectedOption =
    options.find((option) => option.value === value) ||
    options[0];

  // =========================
  // CLOSE ON OUTSIDE CLICK
  // =========================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        isOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        onToggle(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, [isOpen, onToggle]);

  // =========================
  // SELECT OPTION
  // =========================

  const handleSelect = (option) => {
    onChange(option.value);
    onToggle(false);
  };

  return (
    <div
      ref={dropdownRef}
      className={`relative w-full ${width}`}
    >
      {/* ================= BUTTON ================= */}

      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        className={`flex h-12 w-full items-center cursor-pointer justify-between rounded-[10px] border bg-white px-4 text-[16px] text-[#475467] outline-none transition ${
          isOpen
            ? "border-[#2563EB]"
            : "border-[#DCE3ED]"
        }`}
      >
        <span>
          {selectedOption?.value === "All"
            ? label
            : selectedOption?.label || label}
        </span>

        <ChevronDown
          size={18}
          className={`text-[#64748B] transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* ================= MENU ================= */}

      {isOpen && (
        <div className="absolute left-0 top-[56px] z-[100] w-[180px] overflow-hidden rounded-[16px] border border-[#D6E0EF] bg-white shadow-[0_10px_30px_rgba(16,24,40,0.15)]">

          {/* Header */}

          <div className="border-b border-[#D6E0EF] px-8 py-2">
            <p className="text-[16px] font-bold text-[#18253A]">
              {label}
            </p>
          </div>

          {/* Options */}

          <div className="px-8 py-2">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option)}
                className={`block w-full py-1 text-left cursor-pointer text-[14px] transition hover:bg-[#F8FAFC] ${
                  option.color ||
                  "font-medium text-[#18253A]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

        </div>
      )}
    </div>
  );
};

export default StatusDropdown;