import {
    User,
    Mail,
    Briefcase,
    CalendarDays,
    ShieldCheck,
    FileSpreadsheet,
    Pencil,
} from "lucide-react";
import { normalizeRole } from "../../../../utils/helper/roleUtils";
import {
    ADMIN_PORTAL_MODULES,
} from "../../SubAdminManagement/subAdminModules";
import {
    apiPermissionsToUi,
    convertExpiryDate,
} from "../../SubAdminManagement/subAdminAdapter";

const getStoredUser = () => {
    try {
        const user = JSON.parse(localStorage.getItem("user") || "null");
        return user && typeof user === "object" ? user : {};
    } catch {
        return {};
    }
};

const getDisplayValue = (...values) => {
    const value = values.find(
        (candidate) =>
            candidate !== null &&
            candidate !== undefined &&
            String(candidate).trim() !== ""
    );
    return value === undefined ? "—" : String(value);
};

const getRoleLabel = (user) => {
    const storedRole =
        typeof user.role === "object" ? user.role?.name : user.role;
    const roleFromStorage =
        typeof localStorage === "undefined" ? "" : localStorage.getItem("userRole");
    const role = storedRole || user.userRole || user.roleName || roleFromStorage;
    if (!role) return "—";

    const normalizedRole = normalizeRole(role);
    if (normalizedRole === "subadmin") return "Sub-admin";
    if (normalizedRole === "superadmin") return "Super Admin";
    if (normalizedRole === "admin") return "Admin";

    return String(role)
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const getExpiryDate = (user) => {
    const expiry = convertExpiryDate(user.expiryDate);
    if (!expiry.valid || !expiry.dateOnly) return "—";
    const [year, month, day] = expiry.dateOnly.split("-");
    return `${day}/${month}/${year}`;
};

const getAccountStatus = (user) => {
    const expiry = convertExpiryDate(user.expiryDate);
    if (expiry.isExpired) return "Expired";
    if (typeof user.status === "string" && user.status.trim()) {
        return user.status;
    }
    if (typeof user.accountStatus === "string" && user.accountStatus.trim()) {
        return user.accountStatus;
    }
    if (typeof user.isActive === "boolean") {
        return user.isActive ? "Active" : "Inactive";
    }
    return "—";
};

const getGrantedPermissions = (permissions) => {
    const normalizedPermissions = Array.isArray(permissions)
        ? apiPermissionsToUi(permissions)
        : permissions && typeof permissions === "object"
          ? permissions
          : {};

    return ADMIN_PORTAL_MODULES.flatMap((module) => {
        const permission = normalizedPermissions[module.id];
        if (!permission || !(permission.page || permission.view || permission.edit)) {
            return [];
        }

        const access = ["view", "edit"]
            .filter((action) => permission[action])
            .map((action) => action[0].toUpperCase() + action.slice(1));
        return [{
            id: module.id,
            label: module.label,
            access: access.length ? access.join(", ") : "Page access",
        }];
    });
};

const PersonalInfoCard = () => {
    const user = getStoredUser();
    const fullName = getDisplayValue(
        user.fullName,
        user.name,
        [user.firstName, user.lastName].filter(Boolean).join(" ")
    );
    const permissions = getGrantedPermissions(user.permissions);
    const personalInfo = {
        fullName,
        email: getDisplayValue(user.email),
        role: getRoleLabel(user),
        accountStatus: getAccountStatus(user),
        expiryDate: getExpiryDate(user),
        csvAccess:
            typeof user.canExportCsv === "boolean"
                ? user.canExportCsv
                    ? "Allowed"
                    : "Restricted"
                : "—",
    };

    return (
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-xs">
            {/* Card Header */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EEF4FF] text-[#0052D4] flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-[#0052D4]" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                        Personal Information
                    </h2>
                </div>

                <button
                    type="button"
                    className="w-[82px] h-[30px] rounded-[6px] border border-[#2563EB] text-[#2563EB] font-medium text-sm py-[4px] px-[12px] flex items-center justify-center gap-1.5 transition-all cursor-default"
                >
                    <Pencil className="w-3.5 h-3.5 text-[#2563EB] stroke-[2.2]" />
                    <span>Edit</span>
                </button>
            </div>

            {/* Info Fields Grid: 2 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-12 mt-6">
                {/* Column 1 */}
                <div className="space-y-5">
                    {/* Full Name */}
                    <div className="flex items-start gap-3.5">
                        <User className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Full Name
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {personalInfo.fullName}
                            </span>
                        </div>
                    </div>

                    {/* Email Address */}
                    <div className="flex items-start gap-3.5">
                        <Mail className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Email Address
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {personalInfo.email}
                            </span>
                        </div>
                    </div>

                    {/* Role */}
                    <div className="flex items-start gap-3.5">
                        <Briefcase className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Role
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {personalInfo.role}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Column 2 */}
                <div className="space-y-5">
                    {/* Expiry Date */}
                    <div className="flex items-start gap-3.5">
                        <CalendarDays className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Expiry Date
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {personalInfo.expiryDate}
                            </span>
                        </div>
                    </div>

                    {/* Account Status */}
                    <div className="flex items-start gap-3.5">
                        <ShieldCheck className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Account Status
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {personalInfo.accountStatus}
                            </span>
                        </div>
                    </div>

                    {/* Export CSV Access */}
                    <div className="flex items-start gap-3.5">
                        <FileSpreadsheet className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Export CSV Access
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {personalInfo.csvAccess}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Module Permissions
                    </span>
                    {permissions.length > 0 ? (
                        <ul className="flex flex-wrap gap-2 mt-2">
                            {permissions.map((permission) => (
                                <li
                                    key={permission.id}
                                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700"
                                >
                                    <span className="font-semibold">{permission.label}</span>
                                    <span className="text-slate-500"> · {permission.access}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                            —
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PersonalInfoCard;
