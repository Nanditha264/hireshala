import { useMemo, useState } from "react";
import {
  Plus,
  Eye,
  EyeOff,
  Users,
  ShieldCheck,
  UserCheck,
  PauseCircle,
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

  const adminFilterKey = `${searchTerm}|${statusFilter}`;
  const [prevAdminFilterKey, setPrevAdminFilterKey] = useState(adminFilterKey);
  if (adminFilterKey !== prevAdminFilterKey) {
    setPrevAdminFilterKey(adminFilterKey);
    setCurrentPage(1);
  }

  const paginatedAdmins = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredAdmins.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredAdmins, currentPage, rowsPerPage]);

  return (
    <div className="min-h-screen space-y-6">
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="flex items-center justify-center gap-2 rounded-lg hover:shadow cursor-pointer bg-[#0d428d] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#093672]"
      >
        <Plus size={18} />
        Add Sub-Admin
      </button>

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

