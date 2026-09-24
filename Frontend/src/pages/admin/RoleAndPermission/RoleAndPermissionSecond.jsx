import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Grid2X2,
  UserRound,
  BriefcaseBusiness,
  CreditCard,
  BarChart3,
  Settings,
  ShieldCheck,
  Layers3,
  Trash2,
  ChevronDown,
  UsersRound,
  Eye,
  EyeOff,
} from "lucide-react";

const ACTIONS = ["view", "create", "edit", "delete"];

const MODULES = [
  {
    name: "Dashboard",
    icon: Grid2X2,
    active: true,
  },
  {
    name: "Recruiter Management",
    icon: UserRound,
    active: true,
  },
  {
    name: "Internship Management",
    icon: BriefcaseBusiness,
    active: true,
  },
  {
    name: "Job Management",
    icon: BriefcaseBusiness,
    active: true,
  },
  {
    name: "Payment Management",
    icon: CreditCard,
    active: true,
  },
  {
    name: "Reports & Analytics",
    icon: BarChart3,
    active: true,
  },
  {
    name: "Settings",
    icon: Settings,
    active: false,
  },
  {
    name: "Role & Permission",
    icon: ShieldCheck,
    active: false,
  },
];

const INITIAL_FORM_DATA = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  expiryDate: "",
  selectedRole: "HR Manager",
};

const INITIAL_PERMISSIONS = MODULES.reduce((acc, module) => {
  acc[module.name] = ACTIONS.reduce((actions, action) => {
    actions[action] = false;
    return actions;
  }, {});

  return acc;
}, {});

const ROLE_OPTIONS = [
  "HR Manager",
  "Admin",
  "Recruiter",
  "Hiring Manager",
];

const SUMMARY_ITEMS = [
  {
    icon: Clock3,
    title: "Last Login",
    value: "12 Jun 2025",
    sub: "10:30 AM",
  },
  {
    icon: CalendarDays,
    title: "Account Created On",
    value: "09 Jun 2025",
    sub: "10:30 AM",
    variant: "green",
  },
  {
    icon: UsersRound,
    title: "Created By",
    value: "Admin",
    sub: "Aman Singh",
    variant: "purple",
  },
  {
    icon: Layers3,
    title: "Access Type",
    value: "Limited Access",
    sub: "6 Pages",
    variant: "yellow",
  },
];

const INPUT_CLASS = "admin-input";

const SECTION_CLASS =
  "mx-4 rounded-[10px] bg-white px-5 pb-6 pt-5 md:mx-6 md:px-6 lg:mx-8 lg:px-7";

const BUTTON_BASE_CLASS =
  "flex items-center justify-center rounded-[6px] transition";

const RoleandPermission = () => {
  const [selectAll, setSelectAll] = useState(false);
  const [accountStatus, setAccountStatus] = useState(true);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [permissions, setPermissions] = useState(INITIAL_PERMISSIONS);

  const [errors, setErrors] = useState({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    if (!fullName) {
      newErrors.fullName = "Full Name is required.";
    } else if (fullName.length < 2) {
      newErrors.fullName = "Full Name must be at least 2 characters.";
    }

    if (!email) {
      newErrors.email = "Email ID is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.selectedRole) {
      newErrors.selectedRole = "Please select a role.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = "Expiry Date is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const togglePermission = (module, permission) => {
    setPermissions((previous) => ({
      ...previous,
      [module]: {
        ...previous[module],
        [permission]: !previous[module][permission],
      },
    }));

    setSelectAll(false);
  };

  const handleSelectAll = () => {
    const newValue = !selectAll;

    const updatedPermissions = Object.fromEntries(
      Object.keys(permissions).map((module) => [
        module,
        Object.fromEntries(
          ACTIONS.map((action) => [action, newValue])
        ),
      ])
    );

    setPermissions(updatedPermissions);
    setSelectAll(newValue);
  };

  const handleSave = () => {
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    console.log("Form Data:", formData);
    console.log("Permissions:", permissions);
    console.log("Account Status:", accountStatus);

    alert("Changes saved successfully!");
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this account?"
    );

    if (confirmed) {
      console.log("Account deleted");
    }
  };

  return (
    <div className="min-h-screen w-full">
      <div className="flex min-h-screen w-full flex-col">
        <Header />

        <BasicInformation
          formData={formData}
          errors={errors}
          accountStatus={accountStatus}
          onInputChange={handleInputChange}
          onAccountStatusChange={() =>
            setAccountStatus((previous) => !previous)
          }
          showPassword={showPassword}
          showConfirmPassword={showConfirmPassword}
          onTogglePassword={() =>
            setShowPassword((previous) => !previous)
          }
          onToggleConfirmPassword={() =>
            setShowConfirmPassword((previous) => !previous)
          }
        />

        <PermissionsSection
          permissions={permissions}
          selectAll={selectAll}
          onSelectAll={handleSelectAll}
          onTogglePermission={togglePermission}
        />

        <AccountSummary />

        <FooterActions
          onDelete={handleDelete}
          onSave={handleSave}
        />
      </div>

      <AdminInputStyles />
    </div>
  );
};

const Header = () => {
  return (
    <header className="w-full px-6 pb-5 pt-7 md:px-10 lg:px-12">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h1 className="text-[30px] font-bold leading-tight text-[#073c86] md:text-[34px]">
            Admin Panel
          </h1>

          <p className="mt-2 text-[13px] text-[#8a9bb4] md:text-[14px]">
            Manage Admin Accounts and their candidate access permissions
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.history.back()}
          className={`${BUTTON_BASE_CLASS} h-[42px] shrink-0 cursor-pointer gap-2 bg-[#003b82] px-6 text-[12px] font-semibold text-white shadow-sm hover:bg-[#002f69]`}
        >
          <ArrowLeft size={16} />
          Back to list
        </button>
      </div>
    </header>
  );
};

const BasicInformation = ({
  formData,
  errors,
  accountStatus,
  onInputChange,
  onAccountStatusChange,
  showPassword,
  showConfirmPassword,
  onTogglePassword,
  onToggleConfirmPassword,
}) => {
  const expiryDateRef = useRef(null);

  const openDatePicker = () => {
    if (expiryDateRef.current) {
      if (typeof expiryDateRef.current.showPicker === "function") {
        expiryDateRef.current.showPicker();
      } else {
        expiryDateRef.current.focus();
      }
    }
  };

  return (
    <section className={SECTION_CLASS}>
      <h2 className="text-[18px] font-bold text-[#073c86] md:text-[20px]">
        Basic Information
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
        <FormField
          label="Full Name"
          required
          error={errors.fullName}
        >
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={onInputChange}
            placeholder="e.g. Aman Nagpal"
            className={`${INPUT_CLASS} ${
              errors.fullName ? "admin-input-error" : ""
            }`}
          />
        </FormField>

        <FormField
          label="Email ID"
          required
          error={errors.email}
        >
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onInputChange}
            placeholder="agam@hireshala.com"
            className={`${INPUT_CLASS} ${
              errors.email ? "admin-input-error" : ""
            }`}
          />
        </FormField>

        <FormField
          label="Role"
          required
          error={errors.selectedRole}
        >
          <RoleSelect
            value={formData.selectedRole}
            onChange={onInputChange}
            hasError={Boolean(errors.selectedRole)}
          />
        </FormField>

        <FormField
          label="Password"
          required
          error={errors.password}
        >
          <PasswordInput
            name="password"
            value={formData.password}
            onChange={onInputChange}
            placeholder="••••••••••••"
            showPassword={showPassword}
            onToggle={onTogglePassword}
            hasError={Boolean(errors.password)}
          />
        </FormField>

        <FormField
          label="Confirm Password"
          required
          error={errors.confirmPassword}
        >
          <PasswordInput
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={onInputChange}
            placeholder="••••••••••••"
            showPassword={showConfirmPassword}
            onToggle={onToggleConfirmPassword}
            hasError={Boolean(errors.confirmPassword)}
          />
        </FormField>

        <FormField
          label="Expiry Date"
          required
          error={errors.expiryDate}
        >
          <div className="relative">
            <input
              ref={expiryDateRef}
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={onInputChange}
              onClick={openDatePicker}
              className={`${INPUT_CLASS} cursor-pointer pr-11 ${
                errors.expiryDate ? "admin-input-error" : ""
              }`}
            />

            <button
              type="button"
              onClick={openDatePicker}
              aria-label="Open expiry date calendar"
              className="absolute right-0 top-0 flex h-full w-11 cursor-pointer items-center justify-center text-[#718096] hover:text-[#073c86]"
            >
              <CalendarDays size={17} />
            </button>
          </div>
        </FormField>
      </div>

      <AccountStatus
        active={accountStatus}
        onToggle={onAccountStatusChange}
      />
    </section>
  );
};

const PasswordInput = ({
  name,
  value,
  onChange,
  placeholder,
  showPassword,
  onToggle,
  hasError,
}) => {
  return (
    <div className="relative">
      <input
        type={showPassword ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${INPUT_CLASS} pr-11 ${
          hasError ? "admin-input-error" : ""
        }`}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={showPassword ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center text-[#718096] hover:text-[#073c86]"
      >
        {showPassword ? (
          <Eye size={17} />
        ) : (
          <EyeOff size={17} />
        )}
      </button>
    </div>
  );
};

const RoleSelect = ({ value, onChange, hasError }) => {
  return (
    <div className="relative">
      <select
        name="selectedRole"
        value={value}
        onChange={onChange}
        className={`${INPUT_CLASS} cursor-pointer appearance-none pr-10 ${
          hasError ? "admin-input-error" : ""
        }`}
      >
        {ROLE_OPTIONS.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>

      <ChevronDown
        size={17}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#718096]"
      />
    </div>
  );
};

const AccountStatus = ({ active, onToggle }) => {
  return (
    <div className="mt-6 flex items-center gap-4">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-[#303030]">
        Account Status
      </span>

      <button
        type="button"
        onClick={onToggle}
        aria-label={`Set account status to ${
          active ? "inactive" : "active"
        }`}
        className={`relative h-[20px] w-[38px] cursor-pointer rounded-full transition ${
          active ? "bg-[#0d6edb]" : "bg-[#cbd5e1]"
        }`}
      >
        <span
          className={`absolute top-[3px] h-[14px] w-[14px] rounded-full bg-white shadow-sm transition-all ${
            active ? "right-[3px]" : "left-[3px]"
          }`}
        />
      </button>

      <span
        className={`text-[12px] font-medium ${
          active ? "text-[#329c57]" : "text-[#8a8a8a]"
        }`}
      >
        {active ? "Active" : "Inactive"}
      </span>
    </div>
  );
};

const PermissionsSection = ({
  permissions,
  selectAll,
  onSelectAll,
  onTogglePermission,
}) => {
  return (
    <section className={`${SECTION_CLASS} mt-5`}>
      <div className="flex items-start justify-between gap-5">
        <div>
          <h2 className="text-[18px] font-bold text-[#073c86] md:text-[20px]">
            Assign Permissions
          </h2>

          <p className="mt-1 text-[12px] text-[#718096] md:text-[13px]">
            Select the modules and actions this sub-admin can access.
          </p>
        </div>

        <SelectAll
          checked={selectAll}
          onChange={onSelectAll}
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MODULES.map((module) => (
          <PermissionCard
            key={module.name}
            {...module}
            permissions={permissions[module.name]}
            onToggle={onTogglePermission}
          />
        ))}
      </div>
    </section>
  );
};

const SelectAll = ({ checked, onChange }) => {
  return (
    <label className="mt-1 flex cursor-pointer items-center gap-2 whitespace-nowrap text-[11px] font-semibold text-[#073c86] md:text-[12px]">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-[16px] w-[16px] cursor-pointer rounded border-[#c9d5e5]"
      />
      Select All
    </label>
  );
};

const PermissionCard = ({
  name,
  icon: Icon,
  permissions,
  onToggle,
}) => {
  const hasPermission = Object.values(
    permissions || {}
  ).some(Boolean);

  const cardClass = hasPermission
    ? "border-[#1454b8] bg-white"
    : "border-[#e1e7ef] bg-[#fbfcfe]";

  const iconClass = hasPermission
    ? "bg-[#eef4ff] text-[#1454b8]"
    : "bg-[#f1f4f7] text-[#8d9aab]";

  const titleClass = hasPermission
    ? "text-[#073c86]"
    : "text-[#435168]";

  return (
    <div
      className={`rounded-[14px] border px-4 py-4 transition ${cardClass}`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[7px] ${iconClass}`}
        >
          <Icon size={15} />
        </div>

        <span
          className={`text-[11px] font-semibold md:text-[12px] ${titleClass}`}
        >
          {name}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {ACTIONS.map((action) => (
          <PermissionCheckbox
            key={action}
            action={action}
            checked={permissions?.[action] || false}
            onChange={() => onToggle(name, action)}
          />
        ))}
      </div>
    </div>
  );
};

const PermissionCheckbox = ({
  action,
  checked,
  onChange,
}) => {
  return (
    <label className="flex h-[29px] cursor-pointer items-center gap-2 rounded-full bg-[#f0f4f8] px-2.5 transition hover:bg-[#e7edf4]">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-[15px] w-[15px] cursor-pointer rounded border-[#cbd5e1]"
      />

      <span className="text-[10px] capitalize text-[#526176] md:text-[11px]">
        {action}
      </span>
    </label>
  );
};

const AccountSummary = () => {
  return (
    <section className={`${SECTION_CLASS} mt-5`}>
      <h2 className="text-[18px] font-bold text-[#073c86] md:text-[20px]">
        Account Summary
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SUMMARY_ITEMS.map((item) => (
          <SummaryCard
            key={item.title}
            {...item}
          />
        ))}
      </div>
    </section>
  );
};

const SummaryCard = ({
  icon: Icon,
  title,
  value,
  sub,
  variant,
}) => {
  const iconClasses = {
    green: "bg-[#ecfff4] text-[#1eaa61]",
    purple: "bg-[#f4efff] text-[#8154e8]",
    yellow: "bg-[#fff9e8] text-[#efa900]",
  };

  const iconClass =
    iconClasses[variant] || "bg-[#edf4ff] text-[#1554ae]";

  return (
    <div className="flex min-h-[76px] items-center gap-4 rounded-[14px] border border-[#e7edf4] bg-[#f8fafc] px-4 py-3">
      <div
        className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full ${iconClass}`}
      >
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] text-[#687b94] md:text-[11px]">
          {title}
        </p>

        <p className="mt-0.5 truncate text-[13px] font-bold text-[#30415a] md:text-[14px]">
          {value}
        </p>

        <p className="mt-0.5 text-[10px] text-[#8ba0b9] md:text-[11px]">
          {sub}
        </p>
      </div>
    </div>
  );
};

const FooterActions = ({ onDelete, onSave }) => {
  return (
    <footer className="mt-5 flex min-h-[75px] items-center justify-between border-t border-[#dce3ec] bg-white px-5 md:px-8">
      <button
        type="button"
        onClick={onDelete}
        className={`${BUTTON_BASE_CLASS} h-[40px] cursor-pointer gap-2 border border-red-500 px-6 text-[12px] font-medium text-red-500 hover:bg-red-50`}
      >
        <Trash2 size={15} />
        Delete Account
      </button>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="h-[40px] cursor-pointer rounded-[6px] bg-[#f1f5f9] px-8 text-[12px] font-medium text-[#222] transition hover:bg-[#e5eaf0]"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onSave}
          className="h-[40px] cursor-pointer rounded-[6px] bg-[#003b82] px-8 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#002f69]"
        >
          Save Changes
        </button>
      </div>
    </footer>
  );
};

const FormField = ({
  label,
  required = false,
  error,
  children,
}) => {
  return (
    <div className="w-full">
      <label className="mb-2 block text-[11px] font-semibold text-[#303030] md:text-[12px]">
        {label}

        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      {children}

      {error && (
        <p className="mt-1 text-[10px] font-medium text-red-500 md:text-[11px]">
          {error}
        </p>
      )}
    </div>
  );
};

const AdminInputStyles = () => {
  return (
    <style>{`
      .admin-input {
        width: 100%;
        height: 40px;
        border: 1px solid #d6dce5;
        border-radius: 6px;
        background: #ffffff;
        padding: 0 12px;
        font-size: 12px;
        color: #27364d;
        outline: none;
        transition: all 0.15s ease;
      }

      .admin-input::placeholder {
        color: #94a3b8;
      }

      .admin-input:hover {
        border-color: #b8c4d4;
      }

      .admin-input:focus {
        border-color: #2563a8;
        box-shadow: 0 0 0 2px rgba(37, 99, 168, 0.08);
      }

      .admin-input[type="date"] {
        cursor: pointer;
      }

      .admin-input[type="date"]::-webkit-calendar-picker-indicator {
        cursor: pointer;
        opacity: 1;
      }

      .admin-input-error {
        border-color: #ef4444 !important;
      }

      .admin-input-error:focus {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.08);
      }

      @media (min-width: 768px) {
        .admin-input {
          height: 42px;
          font-size: 13px;
        }
      }
    `}</style>
  );
};

export default RoleandPermission;