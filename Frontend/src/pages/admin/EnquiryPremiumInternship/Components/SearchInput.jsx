import React from 'react';
import AdminSearchBar from '../../../../components/admin/common/AdminSearchBar';

export default function SearchInput({ value, onChange, placeholder }) {
  return (
    <AdminSearchBar
      value={value}
      onChange={(e) => onChange(e.target ? e.target.value : e)}
      onClear={() => onChange('')}
      placeholder={placeholder || 'Search by Name, Email, Number...'}
      className="flex-1 min-w-0"
    />
  );
}