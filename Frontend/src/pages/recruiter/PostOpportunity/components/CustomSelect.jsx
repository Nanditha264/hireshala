import React from 'react';
import Select from '../../../../components/Common_ui/Select/Select';

const CustomSelect = ({ label, value, onChange, placeholder, icon, options, required = false }) => {
  return (
    <Select
      label={label}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      icon={icon}
      options={options}
      required={required}
    />
  );
};

export default CustomSelect;