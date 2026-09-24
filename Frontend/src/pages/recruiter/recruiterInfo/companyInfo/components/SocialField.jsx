import { INPUT_CLASS } from "../../formConstants";

const SocialField = ({
  id,
  icon: Icon,
  placeholder,
  register,
  rules,
  required,
  hasError,
  watch,
}) => {
  const value = watch ? watch(id) : undefined;
  const isValueEmpty = value === undefined || value === "";

  return (
    <div className="relative flex items-center z-0">
      <Icon
        size={17}
        className="absolute left-2.5 sm:left-3.5 text-[#94A3B8] pointer-events-none z-10"
        aria-hidden="true"
      />
      <input
        id={id}
        type="text"
        aria-label={placeholder}
        placeholder={required ? "" : placeholder}
        aria-invalid={hasError}
        className={`${INPUT_CLASS} pl-9 sm:pl-10 ${
          hasError ? "border-red-500" : "border-[#D0D5DD]"
        }`}
        {...register(id, rules)}
      />
      {required && isValueEmpty && (
        <span className="absolute left-9 sm:left-10 pointer-events-none text-[12px] sm:text-[14px] text-[#98A2B3] flex items-center z-10">
          <span>{placeholder}</span>
          <span className="text-red-500 ml-0.5">*</span>
        </span>
      )}
    </div>
  );
};

export default SocialField;
