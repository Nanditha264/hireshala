
import Select from '../../../../components/Common_ui/Select/Select';

const CustomSelect = ({
  label,
  value,
  onChange,
  placeholder,
  icon,
  options,
  required = false,
  className = "",
  size = "sm",
  labelClassName = "",
  buttonClassName = "",
}) => {
  return (
    <Select
      label={label}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      icon={icon}
      options={options}
      required={required}
      className={className}
      size={size}
      labelClassName={labelClassName}
      buttonClassName={buttonClassName}
    />
  );
};

export default CustomSelect;