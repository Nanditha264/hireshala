import { INPUT_CLASS, LABEL_CLASS, ERROR_CLASS } from "../../formConstants";

const InputField = ({
  id,
  label,
  type = "text",
  placeholder,
  register,
  errors,
  rules,
  icon: Icon,
  className = "",
  ...props
}) => {
  const hasError = Boolean(errors[id]);

  return (
    <div className="flex flex-col">
      <label htmlFor={id} className={LABEL_CLASS}>
        {label} <span className="text-red-500">*</span>
      </label>

      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={17}
            className="absolute left-2.5 sm:left-3.5 text-[#94A3B8] pointer-events-none"
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          aria-invalid={hasError}
          className={`${INPUT_CLASS} ${Icon ? "pl-9 sm:pl-10" : ""} ${
            hasError ? "border-red-500" : "border-[#D0D5DD]"
          } ${className}`}
          {...register(id, rules)}
          {...props}
        />
      </div>
      {hasError && (
        <span className={ERROR_CLASS} role="alert">
          {errors[id]?.message}
        </span>
      )}
    </div>
  );
};

export default InputField;
