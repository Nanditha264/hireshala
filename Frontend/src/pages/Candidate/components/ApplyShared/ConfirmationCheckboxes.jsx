import { Check } from "lucide-react";

const Checkbox = ({ checked, onChange, children }) => {
  return (
    <label className="flex items-start gap-2.5 sm:gap-3 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="hidden"
      />

      {/* Custom Checkbox */}
      <div
        className={`mt-[2px] h-4.5 w-4.5 sm:h-5 sm:w-5 rounded-md border flex items-center justify-center transition-all duration-200 shrink-0 ${
          checked
            ? "bg-[#2554E0] border-[#2554E0]"
            : "bg-white border-[#CBD5E1]"
        }`}
      >
        {checked && (
          <Check
            size={13}
            strokeWidth={3}
            className="text-white sm:w-3.5 sm:h-3.5"
          />
        )}
      </div>

      {/* Text */}
      <span className="text-[13px] sm:text-[14px] leading-snug text-[#475569]">
        {children}
      </span>
    </label>
  );
};

const ConfirmationCheckboxes = ({
  confirmInfo,
  setConfirmInfo,
  shareProfile,
  setShareProfile,
}) => {
  return (
    <div className="w-full mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
      <Checkbox
        checked={confirmInfo}
        onChange={setConfirmInfo}
      >
        I confirm that the information provided is accurate
      </Checkbox>

      <Checkbox
        checked={shareProfile}
        onChange={setShareProfile}
      >
        I agree to share my profile with the hiring company.
      </Checkbox>
    </div>
  );
};

export default ConfirmationCheckboxes;
