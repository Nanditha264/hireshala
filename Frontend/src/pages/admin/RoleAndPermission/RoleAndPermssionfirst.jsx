import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Plus,
  Eye,
  EyeOff,
  Users,
  ShieldCheck,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CalendarDays,
  Pencil,
  PauseCircle,
  Trash2,
  LayoutDashboard,
  BriefcaseBusiness,
  WalletCards,
  X,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import ViewButton from "../../../components/admin/common/ViewButton";
import CreateSubAdminModal from "./components/CreateSubAdminModal";
const subAdmins = [
  {
    id: 1,
    name: "Rohan Sharma",
    email: "rohan@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Limited Access",
    date: "2026-09-02",
    status: "Active",
  },
  {
    id: 2,
    name: "Anjanay Verma",
    email: "anjanay@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Full Access",
    date: "2026-09-01",
    status: "Active",
  },
  {
    id: 3,
    name: "Vikram Singh",
    email: "vikram@Hireshala.com",
    password: "siddhant",
    role: "Operations Admin",
    access: "Limited Access",
    date: "2026-08-30",
    status: "Active",
  },
  {
    id: 4,
    name: "Priya Sharma",
    email: "priya@Hireshala.com",
    password: "siddhant",
    role: "Placement Officer",
    access: "Full Access",
    date: "2026-08-28",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Rahul Mehta",
    email: "rahul@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Limited Access",
    date: "2026-08-25",
    status: "Active",
  },
  {
    id: 6,
    name: "Aman Gupta",
    email: "aman@Hireshala.com",
    password: "siddhant",
    role: "Operations Admin",
    access: "Full Access",
    date: "2026-08-23",
    status: "Active",
  },
  {
    id: 7,
    name: "Neha Kapoor",
    email: "neha@Hireshala.com",
    password: "siddhant",
    role: "Placement Officer",
    access: "Limited Access",
    date: "2026-08-20",
    status: "Active",
  },
  {
    id: 8,
    name: "Arjun Malhotra",
    email: "arjun@Hireshala.com",
    password: "siddhant",
    role: "Support Executive",
    access: "Limited Access",
    date: "2026-08-18",
    status: "Inactive",
  },
  {
    id: 9,
    name: "Sneha Patel",
    email: "sneha@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Full Access",
    date: "2026-08-16",
    status: "Active",
  },
  {
    id: 10,
    name: "Karan Joshi",
    email: "karan@Hireshala.com",
    password: "siddhant",
    role: "Operations Admin",
    access: "Limited Access",
    date: "2026-08-14",
    status: "Active",
  },
  {
    id: 11,
    name: "Pooja Verma",
    email: "pooja@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Full Access",
    date: "2026-08-12",
    status: "Active",
  },
  {
    id: 12,
    name: "Nikhil Jain",
    email: "nikhil@Hireshala.com",
    password: "siddhant",
    role: "Support Executive",
    access: "Limited Access",
    date: "2026-08-10",
    status: "Active",
  },
  {
    id: 13,
    name: "Aditi Singh",
    email: "aditi@Hireshala.com",
    password: "siddhant",
    role: "Placement Officer",
    access: "Full Access",
    date: "2026-08-08",
    status: "Inactive",
  },
  {
    id: 14,
    name: "Ritesh Kumar",
    email: "ritesh@Hireshala.com",
    password: "siddhant",
    role: "Operations Admin",
    access: "Limited Access",
    date: "2026-08-06",
    status: "Active",
  },
  {
    id: 15,
    name: "Simran Kaur",
    email: "simran@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Full Access",
    date: "2026-08-04",
    status: "Active",
  },
  {
    id: 16,
    name: "Mohit Agarwal",
    email: "mohit@Hireshala.com",
    password: "siddhant",
    role: "Finance Executive",
    access: "Limited Access",
    date: "2026-08-02",
    status: "Inactive",
  },
  {
    id: 17,
    name: "Kavya Nair",
    email: "kavya@Hireshala.com",
    password: "siddhant",
    role: "Support Executive",
    access: "Full Access",
    date: "2026-07-30",
    status: "Active",
  },
  {
    id: 18,
    name: "Aditya Rao",
    email: "aditya@Hireshala.com",
    password: "siddhant",
    role: "Placement Officer",
    access: "Limited Access",
    date: "2026-07-28",
    status: "Active",
  },
  {
    id: 19,
    name: "Megha Shah",
    email: "megha@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Full Access",
    date: "2026-07-26",
    status: "Active",
  },
  {
    id: 20,
    name: "Varun Malhotra",
    email: "varun@Hireshala.com",
    password: "siddhant",
    role: "Operations Admin",
    access: "Limited Access",
    date: "2026-07-24",
    status: "Inactive",
  },
  {
    id: 21,
    name: "Isha Gupta",
    email: "isha@Hireshala.com",
    password: "siddhant",
    role: "Training Coordinator",
    access: "Full Access",
    date: "2026-07-22",
    status: "Active",
  },
  {
    id: 22,
    name: "Yash Tiwari",
    email: "yash@Hireshala.com",
    password: "siddhant",
    role: "Support Executive",
    access: "Limited Access",
    date: "2026-07-20",
    status: "Active",
  },
  {
    id: 23,
    name: "Riya Mehta",
    email: "riya@Hireshala.com",
    password: "siddhant",
    role: "Placement Officer",
    access: "Full Access",
    date: "2026-07-18",
    status: "Inactive",
  },
  {
    id: 24,
    name: "Abhishek Joshi",
    email: "abhishek@Hireshala.com",
    password: "siddhant",
    role: "Corporate Relations",
    access: "Limited Access",
    date: "2026-07-16",
    status: "Active",
  },
  {
    id: 25,
    name: "Tanvi Kapoor",
    email: "tanvi@Hireshala.com",
    password: "siddhant",
    role: "HR Manager",
    access: "Full Access",
    date: "2026-07-14",
    status: "Active",
  },
  {
    id: 26,
    name: "Saurabh Mishra",
    email: "saurabh@Hireshala.com",
    password: "siddhant",
    role: "Operations Admin",
    access: "Limited Access",
    date: "2026-07-12",
    status: "Active",
  },
];

const permissionItems = [
  {
    icon: LayoutDashboard,
    title: "Dashboard Access",
  },
  {
    icon: BriefcaseBusiness,
    title: "Enrollment Module",
  },
  {
    icon: WalletCards,
    title: "Transactions and Payouts",
  },
];

const statistics = [
  {
    label: "Total Roles",
    value: "12",
    icon: Users,
    iconBg: "bg-[#eef5ff]",
    iconColor: "text-[#3328c7]",
    valueColor: "text-[#3026c5]",
  },
  {
    label: "Total Permissions",
    value: "78",
    icon: ShieldCheck,
    iconBg: "bg-[#effcf1]",
    iconColor: "text-[#168c16]",
    valueColor: "text-[#159515]",
  },
  {
    label: "Active Roles",
    value: "26",
    icon: UserCheck,
    iconBg: "bg-[#fff9ef]",
    iconColor: "text-[#ef7200]",
    valueColor: "text-[#f06c00]",
  },
  {
    label: "Inactive Roles",
    value: "3",
    icon: PauseCircle,
    iconBg: "bg-[#fff0f0]",
    iconColor: "text-[#ff1717]",
    valueColor: "text-[#c40000]",
  },
];

const inputClass =
  "h-[38px] w-full rounded-lg border border-[#d9c8c8] px-3 text-[14px] text-gray-700 outline-none focus:border-[#28518b]";

function PermissionRow({ icon: Icon, title }) {
  const [view, setView] = useState(false);
  const [edit, setEdit] = useState(false);

  const permissionOptions = [
    {
      label: "View",
      checked: view,
      onChange: setView,
      className: "",
    },
    {
      label: "Edit",
      checked: edit,
      onChange: setEdit,
      className: "ml-5",
    },
  ];

  return (
    <div className="flex min-h-[51px] items-center rounded-lg border border-[#d8caca] bg-[#f0f4f9] px-4 py-2">
      <div className="flex w-10 items-center">
        <Icon size={24} className="text-[#8492a5]" />
      </div>

      <div className="flex-1 text-[15px] text-[#697386]">{title}</div>

      {permissionOptions.map((option) => (
        <label
          key={option.label}
          className={`${option.className} flex cursor-pointer items-center gap-2 text-[15px] text-[#202630]`}
        >
          <input
            type="checkbox"
            checked={option.checked}
            onChange={(event) => option.onChange(event.target.checked)}
            className="h-5 w-5 cursor-pointer rounded accent-[#174487]"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}

function FormField({
  label,
  type = "text",
  placeholder,
  className = "",
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-[12px] font-medium uppercase text-[#252525]">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function SelectField() {
  return (
    <div>
      <label className="mb-1.5 block text-[12px] font-medium text-[#252525]">
        Role
      </label>

      <div className="relative">
        <select className={`${inputClass} appearance-none bg-white text-[#697386]`}>
          <option>HR Manager</option>
          <option>Operations Admin</option>
          <option>Placement Officer</option>
          <option>Support Executive</option>
        </select>

        <ChevronDown
          size={19}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8993a3]"
        />
      </div>
    </div>
  );
}

function ExpiryField() {
  return (
    <div>
      <label className="mb-1.5 block text-[12px] font-medium text-[#252525]">
        Expiry Date
      </label>

      <div className="relative">
        <input
          type="text"
          placeholder="dd-mm-yyyy"
          className={`${inputClass} pr-9`}
        />

        <CalendarDays
          size={19}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#596270]"
        />
      </div>
    </div>
  );
}

function AccountStatus({ active, setActive }) {
  return (
    <div className="mt-5">
      <p className="text-[12px] font-medium text-[#252525]">
        ACCOUNT STATUS
      </p>

      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setActive(!active)}
          className={`relative h-[17px] w-[39px] rounded-full transition ${active ? "bg-[#165099]" : "bg-gray-300"
            }`}
        >
          <span
            className={`absolute top-[2px] h-[13px] w-[13px] rounded-full bg-white transition ${active ? "right-[2px]" : "left-[2px]"
              }`}
          />
        </button>

        <span
          className={`text-[14px] ${active ? "text-[#37804f]" : "text-gray-500"
            }`}
        >
          {active ? "Active" : "Inactive"}
        </span>
      </div>
    </div>
  );
}

function ModalActionButton({ icon: Icon, children, variant, onClick }) {
  const variants = {
    edit: {
      border: "border-[#174487]",
      text: "text-[#174487]",
      hover: "hover:bg-[#f4f7fb]",
    },
    hold: {
      border: "border-[#f28b42]",
      text: "text-[#e87825]",
      hover: "hover:bg-orange-50",
    },
    delete: {
      border: "border-red-500",
      text: "text-red-500",
      hover: "hover:bg-red-50",
    },
  };

  const style = variants[variant];

  return (
    <button
      onClick={onClick}
      className={`flex h-[48px] items-center justify-center gap-2 rounded-md border text-[14px] font-medium ${style.border} ${style.text} ${style.hover}`}
    >
      <Icon size={17} />
      {children}
    </button>
  );
}
function ExpiryDatePicker({ value, onChange, error }) {
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => new Date());
  const [calendarPosition, setCalendarPosition] = useState({
    top: 0,
    left: 0,
  });
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open || !buttonRef.current) return;

    const updateCalendarPosition = () => {
      const rect = buttonRef.current.getBoundingClientRect();
      const calendarWidth = 280;
      const gap = 8;

      let left = rect.left;
      const maxLeft = window.innerWidth - calendarWidth - 12;

      if (left > maxLeft) {
        left = Math.max(12, maxLeft);
      }

      setCalendarPosition({
        top: rect.bottom + gap,
        left,
      });
    };

    updateCalendarPosition();
    window.addEventListener("resize", updateCalendarPosition);
    window.addEventListener("scroll", updateCalendarPosition, true);

    return () => {
      window.removeEventListener("resize", updateCalendarPosition);
      window.removeEventListener("scroll", updateCalendarPosition, true);
    };
  }, [open]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = value
    ? (() => {
      const [day, month, year] = value.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      date.setHours(0, 0, 0, 0);
      return date;
    })()
    : null;

  const monthStart = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth(),
    1
  );
  const firstDay = monthStart.getDay();
  const daysInMonth = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth() + 1,
    0
  ).getDate();

  const days = [];
  for (let i = 0; i < firstDay; i += 1) days.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) days.push(day);

  const monthName = viewDate.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const formatDate = (day) => {
    const month = String(viewDate.getMonth() + 1).padStart(2, "0");
    const dayValue = String(day).padStart(2, "0");
    return `${dayValue}-${month}-${viewDate.getFullYear()}`;
  };

  const isSameDay = (date, day) =>
    date &&
    date.getFullYear() === viewDate.getFullYear() &&
    date.getMonth() === viewDate.getMonth() &&
    date.getDate() === day;

  const isPast = (day) => {
    const date = new Date(
      viewDate.getFullYear(),
      viewDate.getMonth(),
      day
    );
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  const changeMonth = (amount) => {
    setViewDate(
      new Date(viewDate.getFullYear(), viewDate.getMonth() + amount, 1)
    );
  };

  const handleDateSelect = (day) => {
    if (!day || isPast(day)) return;
    onChange(formatDate(day));
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`${inputClass} flex cursor-pointer items-center justify-between bg-white text-left ${error ? "border-red-500" : ""
          }`}
      >
        <span className={value ? "text-gray-700" : "text-gray-400"}>
          {value || "dd-mm-yyyy"}
        </span>
        <CalendarDays size={18} className="text-[#596270]" />
      </button>

      {open && (
        <div
          className="fixed z-[9999] w-[280px] rounded-xl border border-[#dfe5ec] bg-white p-4 shadow-xl"
          style={{
            top: calendarPosition.top,
            left: calendarPosition.left,
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[#596270] hover:bg-[#f1f5f9]"
            >
              <ChevronLeft size={18} />
            </button>

            <p className="text-[14px] font-semibold text-[#263238]">
              {monthName}
            </p>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[#596270] hover:bg-[#f1f5f9]"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="mb-2 grid grid-cols-7 text-center text-[11px] font-semibold text-[#8a94a3]">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              const disabled = !day || isPast(day);
              const selected = isSameDay(selectedDate, day);

              return (
                <button
                  key={`${day}-${index}`}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleDateSelect(day)}
                  className={`flex h-8 items-center justify-center rounded-md text-[12px] transition ${!day
                    ? "cursor-default"
                    : selected
                      ? "bg-[#073b82] font-semibold text-white"
                      : disabled
                        ? "cursor-not-allowed text-[#cbd2dc]"
                        : "text-[#344054] hover:bg-[#eaf1fb] hover:text-[#174487]"
                    }`}
                >
                  {day || ""}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function ConfigureSubAdminModal({ onClose }) {
  const [active, setActive] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    employeeName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    expiryDate: "",
  });

  const [permissions, setPermissions] = useState({
    "Dashboard Access": {
      view: false,
      edit: false,
    },
    "Enrollment Module": {
      view: false,
      edit: false,
    },
    "Transactions and Payouts": {
      view: false,
      edit: false,
    },
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handlePermissionChange = (title, type, value) => {
    setPermissions((prev) => ({
      ...prev,
      [title]: {
        ...prev[title],
        [type]: value,
      },
    }));

    setErrors((prev) => ({
      ...prev,
      permissions: "",
    }));
  };

  const isValidExpiryDate = (date) => {
    const regex = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

    if (!regex.test(date)) {
      return false;
    }

    const [day, month, year] = date.split("-").map(Number);

    const parsedDate = new Date(year, month - 1, day);

    if (
      parsedDate.getFullYear() !== year ||
      parsedDate.getMonth() !== month - 1 ||
      parsedDate.getDate() !== day
    ) {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return parsedDate >= today;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employeeName.trim()) {
      newErrors.employeeName = "Employee name is required.";
    } else if (formData.employeeName.trim().length < 2) {
      newErrors.employeeName =
        "Employee name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    if (!formData.role) {
      newErrors.role = "Please select a role.";
    }

    if (!formData.expiryDate.trim()) {
      newErrors.expiryDate = "Expiry date is required.";
    } else if (!isValidExpiryDate(formData.expiryDate)) {
      newErrors.expiryDate =
        "Enter a valid future date in DD-MM-YYYY format.";
    }

    const hasPermission = Object.values(permissions).some(
      (permission) => permission.view || permission.edit
    );

    if (!hasPermission) {
      newErrors.permissions =
        "Select at least one module permission.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Submit API call can be added here later.

    console.log("Form submitted:", {
      ...formData,
      active,
      permissions,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 p-4">
      <div className="relative max-h-[95vh] w-full max-w-[445px] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
        >
          <X size={19} />
        </button>

        <div className="flex items-start gap-4 px-5 pt-5">
          <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[#edf3fb]">
            <Users size={35} className="text-[#173f78]" />
          </div>

          <div className="pr-6">
            <h2 className="text-[20px] font-semibold leading-[29px] text-[#28518b]">
              Configure New Sub-Admin
            </h2>

            <p className="mt-1 text-[13px] leading-[16px] text-[#697386]">
              Create and customize sub-admin access with specific module
              permissions
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="px-4 pb-6 pt-8"
        >
          {/* Employee Name */}
          <div>
            <label className="mb-1.5 block text-[12px] font-medium uppercase text-[#252525]">
              Employee Name
            </label>

            <input
              type="text"
              value={formData.employeeName}
              onChange={(event) =>
                handleChange("employeeName", event.target.value)
              }
              placeholder="e.g. Agam Nagpal"
              className={`${inputClass} ${errors.employeeName
                ? "border-red-500"
                : ""
                }`}
            />

            {errors.employeeName && (
              <p className="mt-1 text-[11px] text-red-500">
                {errors.employeeName}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mt-3">
            <label className="mb-1.5 block text-[12px] font-medium uppercase text-[#252525]">
              Email Address
            </label>

            <input
              type="email"
              value={formData.email}
              onChange={(event) =>
                handleChange("email", event.target.value)
              }
              placeholder="agam@Hireshala.com"
              className={`${inputClass} ${errors.email ? "border-red-500" : ""
                }`}
            />

            {errors.email && (
              <p className="mt-1 text-[11px] text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mt-3 grid grid-cols-2 gap-8">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium uppercase text-[#252525]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(event) =>
                    handleChange("password", event.target.value)
                  }
                  placeholder="••••••••••"
                  className={`${inputClass} pr-10 ${errors.password ? "border-red-500" : ""
                    }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8993a3] hover:text-[#174487]"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <Eye size={17} />
                  ) : (
                    <EyeOff size={17} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium uppercase text-[#252525]">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(event) =>
                    handleChange(
                      "confirmPassword",
                      event.target.value
                    )
                  }
                  placeholder="••••••••••"
                  className={`${inputClass} pr-10 ${errors.confirmPassword
                    ? "border-red-500"
                    : ""
                    }`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8993a3] hover:text-[#174487]"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <Eye size={17} />
                  ) : (
                    <EyeOff size={17} />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {/* Role + Expiry Date */}
          <div className="mt-3 grid grid-cols-2 gap-8">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#252525]">
                Role
              </label>

              <div className="relative">
                <select
                  value={formData.role}
                  onChange={(event) =>
                    handleChange("role", event.target.value)
                  }
                  className={`${inputClass} appearance-none bg-white ${errors.role ? "border-red-500" : ""
                    }`}
                >
                  <option value="">Select Role</option>
                  <option value="HR Manager">
                    HR Manager
                  </option>
                  <option value="Operations Admin">
                    Operations Admin
                  </option>
                  <option value="Placement Officer">
                    Placement Officer
                  </option>
                  <option value="Support Executive">
                    Support Executive
                  </option>
                </select>

                <ChevronDown
                  size={19}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8993a3]"
                />
              </div>

              {errors.role && (
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.role}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#252525]">
                Expiry Date
              </label>

              <ExpiryDatePicker
                value={formData.expiryDate}
                onChange={(value) => handleChange("expiryDate", value)}
                error={errors.expiryDate}
              />

              {errors.expiryDate && (
                <p className="mt-1 text-[11px] text-red-500">
                  {errors.expiryDate}
                </p>
              )}
            </div>
          </div>

          <AccountStatus
            active={active}
            setActive={setActive}
          />

          {/* Permissions */}
          <div className="mt-7">
            <h3 className="text-[16px] font-semibold text-[#6b7280]">
              MODULE PERMISSIONS
            </h3>

            <div className="mt-3 space-y-3">
              {permissionItems.map((permission) => (
                <PermissionRow
                  key={permission.title}
                  icon={permission.icon}
                  title={permission.title}
                  view={
                    permissions[permission.title].view
                  }
                  edit={
                    permissions[permission.title].edit
                  }
                  onViewChange={(value) =>
                    handlePermissionChange(
                      permission.title,
                      "view",
                      value
                    )
                  }
                  onEditChange={(value) =>
                    handlePermissionChange(
                      permission.title,
                      "edit",
                      value
                    )
                  }
                />
              ))}
            </div>

            {errors.permissions && (
              <p className="mt-1 text-[11px] text-red-500">
                {errors.permissions}
              </p>
            )}
          </div>

          {/* Create */}
          <button
            type="submit"
            className="mt-6 h-[48px] w-full rounded-md bg-[#073b82] text-[16px]  cursor-pointer font-semibold text-white transition hover:bg-[#06326d]"
          >
            Create Sub-Admin
          </button>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <ModalActionButton
              icon={Pencil}
              variant="edit"
              type="button"
            >
              Edit
            </ModalActionButton>

            <ModalActionButton
              icon={PauseCircle}
              variant="hold"
              type="button"
            >
              Hold
            </ModalActionButton>

            <ModalActionButton
              icon={Trash2}
              variant="delete"
              type="button"
              onClick={onClose}
            >
              Delete
            </ModalActionButton>
          </div>
        </form>
      </div>
    </div>
  );
}
function StatisticsCard({
  label,
  value,
  subtext,
}) {
  return (
    <div
      className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between min-h-[96px] font-['Inter',sans-serif]"
    >
      <div>
        <span
          className="text-[11px] sm:text-xs font-normal text-slate-400 block mb-1 truncate"
          title={label}
        >
          {label}
        </span>
        <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </span>
      </div>
      {subtext && (
        <p className="text-[11px] text-slate-400 font-normal mt-1">
          {subtext}
        </p>
      )}
    </div>
  );
}
function PasswordCell({ admin, visible, onToggle }) {
  const passwordVisible = visible[admin.id];

  return (
    <td className="px-3 py-2.5">
      <div className="flex items-center gap-2 text-[11px] text-slate-500 font-normal">
        <span className="min-w-[65px]">
          {passwordVisible ? admin.password : "••••••••"}
        </span>

        <button
          type="button"
          onClick={() => onToggle(admin.id)}
          className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          aria-label={passwordVisible ? "Hide password" : "Show password"}
          title={passwordVisible ? "Hide password" : "Show password"}
        >
          {passwordVisible ? <Eye size={13} /> : <EyeOff size={13} />}
        </button>
      </div>
    </td>
  );
}
const ROLE_STYLES = {
  "HR Manager": "text-[#00843D]",
  "Operations Admin": "text-[#003B8F]",
  "Placement Officer": "text-[#B51212]",
  "Support Executive": "text-[#00843D]",
  "Finance Executive": "text-[#003B8F]",
  "Corporate Relations": "text-[#B51212]",
  "Training Coordinator": "text-[#00843D]",
}; function StatusBadge({ value, type }) {
  const styles = {
    access: {
      "Full Access": "bg-[#e7f6eb] text-[#39804c] border border-emerald-200/60",
      "Limited Access": "bg-[#ffe8e8] text-[#d34c4c] border border-rose-200/60",
    },
    status: {
      Active: "bg-[#e8f6eb] text-[#38804c] border border-emerald-200/60",
      Inactive: "bg-[#ffe8e8] text-[#d34c4c] border border-rose-200/60",
    },
  };

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-normal ${styles[type][value]
        }`}
    >
      {value}
    </span>
  );
}

function AdminTable({
  admins,
  visiblePasswords,
  togglePassword,
  currentPage,
  totalPages,
  totalItems,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}) {
  const headers = [
    "S.No",
    "Name",
    "Email",
    "Password",
    "Role",
    "Access",
    "Expiry Date",
    "Status",
    "Action",
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-[#dfe8f2] bg-white shadow-sm">
      {/* SEARCH & STATUS FILTER TOOLBAR (Matching Image 2) */}
      <div className="p-3.5 sm:p-4 border-b border-slate-100 flex flex-wrap items-center gap-3 bg-white">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name or email..."
            className="w-full pl-9 pr-3.5 py-2 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0d428d]/10 focus:border-[#0d428d] transition shadow-2xs"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="px-3.5 py-2 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0d428d]/10 focus:border-[#0d428d] cursor-pointer transition shadow-2xs"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px] table-fixed border-collapse">
          <colgroup>
            <col className="w-[70px]" />
            <col className="w-[150px]" />
            <col className="w-[220px]" />
            <col className="w-[130px]" />
            <col className="w-[160px]" />
            <col className="w-[140px]" />
            <col className="w-[130px]" />
            <col className="w-[110px]" />
            <col className="w-[110px]" />
          </colgroup>

          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 select-none">
              {headers.map((header) => (
                <th
                  key={header}
                  className={`px-3 py-3 text-[11px] font-medium text-slate-400 ${header === "Action" ? "text-center sticky right-0 bg-[#FAFBFD] z-10" : header === "S.No" ? "text-center w-12" : "text-left"
                    }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-[11px] text-slate-600">
            {admins.length === 0 ? (
              <tr>
                <td
                  colSpan={headers.length}
                  className="py-12 text-center text-slate-400 font-normal text-xs"
                >
                  No sub-admins found matching your filters.
                </td>
              </tr>
            ) : (
              admins.map((admin, index) => (
                <tr
                  key={admin.id}
                  className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600"
                >
                  {/* S.NO */}
                  <td className="px-3 py-2.5 text-center font-normal text-slate-400 whitespace-nowrap">
                    {(currentPage - 1) * rowsPerPage + index + 1}
                  </td>

                  {/* NAME */}
                  <td className="px-3 py-2.5">
                    <p className="truncate whitespace-nowrap font-normal text-slate-700">
                      {admin.name}
                    </p>
                  </td>

                  {/* EMAIL */}
                  <td className="px-3 py-2.5">
                    <p className="truncate whitespace-nowrap font-normal text-slate-500">
                      {admin.email}
                    </p>
                  </td>

                  {/* PASSWORD */}
                  <PasswordCell
                    admin={admin}
                    visible={visiblePasswords}
                    onToggle={togglePassword}
                  />

                  {/* ROLE */}
                  <td className="px-3 py-2.5">
                    <span
                      className={`whitespace-nowrap text-[11px] font-normal ${ROLE_STYLES[admin.role] || "text-slate-600"
                        }`}
                    >
                      {admin.role}
                    </span>
                  </td>

                  {/* ACCESS */}
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <StatusBadge
                      value={admin.access}
                      type="access"
                    />
                  </td>

                  {/* EXPIRY DATE */}
                  <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">
                    {admin.date}
                  </td>

                  {/* STATUS */}
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <StatusBadge
                      value={admin.status}
                      type="status"
                    />
                  </td>

                  {/* ACTION */}
                  <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                    <Link to="../total-sub-admin">
                      <ViewButton label="View" />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    </div>
  );
}
export default function RolePermission() {
  const [showModal, setShowModal] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [adminsList, setAdminsList] = useState(subAdmins);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const togglePassword = (id) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSaveSubAdmin = (newAdminData) => {
    const newEntry = {
      id: Date.now(),
      name: newAdminData.fullName,
      email: newAdminData.email,
      password: newAdminData.password,
      role: newAdminData.role,
      access: newAdminData.accessSummary || "Limited Access",
      date: newAdminData.expiryDate,
      status: newAdminData.accountStatus || "Active",
    };
    setAdminsList((prev) => [newEntry, ...prev]);
  };

  // Filter admins by search term and status
  const filteredAdmins = useMemo(() => {
    return adminsList.filter((admin) => {
      // 1. Search filter: name or email
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase().trim();
        const matchName = admin.name?.toLowerCase().includes(query);
        const matchEmail = admin.email?.toLowerCase().includes(query);
        if (!matchName && !matchEmail) {
          return false;
        }
      }

      // 2. Status filter
      if (statusFilter !== "all") {
        if (admin.status?.toLowerCase() !== statusFilter.toLowerCase()) {
          return false;
        }
      }

      return true;
    });
  }, [adminsList, searchTerm, statusFilter]);

  const totalItems = filteredAdmins.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const paginatedAdmins = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredAdmins.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredAdmins, currentPage, rowsPerPage]);

  return (
    <div className="min-h-screen  ">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-[38px] font-semibold text-[#244f89]">
            Roles & Permissions
          </h1>

          <p className="mt-1 text-[14px] text-[#737b89]">
            Manage user roles, permissions and control
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg hover:shadow cursor-pointer bg-[#0d428d] px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#093672]"
        >
          <Plus size={20} />
          Add Sub-Admin
        </button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => (
          <StatisticsCard key={stat.label} {...stat} />
        ))}
      </div>

      <AdminTable
        admins={paginatedAdmins}
        visiblePasswords={visiblePasswords}
        togglePassword={togglePassword}
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={(value) => {
          setRowsPerPage(value);
          setCurrentPage(1);
        }}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      {showModal && (
        <CreateSubAdminModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSave={handleSaveSubAdmin}
        />
      )}
    </div>
  );
}

