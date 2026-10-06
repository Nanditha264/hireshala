import StatusFilterDropdown from "../../../../components/admin/common/StatusFilterDropdown";
import { FILTER_OPTIONS } from "./data";

export default function StatusDropdown({ value, onChange }) {
  return (
    <StatusFilterDropdown
      value={value}
      onChange={onChange}
      options={FILTER_OPTIONS}
      allLabel="Status"
    />
  );
}