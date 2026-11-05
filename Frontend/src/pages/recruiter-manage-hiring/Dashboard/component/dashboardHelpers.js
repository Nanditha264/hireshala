export const STORAGE_CLOSED_KEY = "recruiter_manage_hiring_closed_opportunities";
export const STORAGE_DELETED_KEY = "recruiter_manage_hiring_deleted_opportunities";

export const getStoredClosedIds = () => {
  try {
    const raw = localStorage.getItem(STORAGE_CLOSED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const getStoredDeletedIds = () => {
  try {
    const raw = localStorage.getItem(STORAGE_DELETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const addStoredClosedId = (id) => {
  if (!id) return;
  try {
    const current = getStoredClosedIds();
    if (!current.includes(id)) {
      localStorage.setItem(STORAGE_CLOSED_KEY, JSON.stringify([...current, id]));
    }
  } catch (err) {
    console.error("Failed to store closed id:", err);
  }
};

export const removeStoredClosedId = (id) => {
  if (!id) return;
  try {
    const current = getStoredClosedIds();
    const updated = current.filter((storedId) => storedId !== id);
    localStorage.setItem(STORAGE_CLOSED_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to remove stored closed id:", err);
  }
};

export const addStoredDeletedId = (id) => {
  if (!id) return;
  try {
    const current = getStoredDeletedIds();
    if (!current.includes(id)) {
      localStorage.setItem(STORAGE_DELETED_KEY, JSON.stringify([...current, id]));
    }
  } catch (err) {
    console.error("Failed to store deleted id:", err);
  }
};

export const parseLocationString = (loc) => {
  if (!loc) return "Remote";
  if (typeof loc === "string") return loc;
  if (typeof loc === "object") {
    const parts = [];
    if (loc.city) parts.push(loc.city);
    if (loc.state) parts.push(loc.state);
    if (parts.length > 0) return parts.join(", ");
    if (loc.country) return loc.country;
    if (loc.name) return loc.name;
    return "Remote";
  }
  return String(loc);
};

export const parseFieldString = (field, defaultVal = "") => {
  if (!field) return defaultVal;
  if (typeof field === "string") return field;
  if (typeof field === "object") {
    return field.name || field.title || field.label || defaultVal;
  }
  return String(field);
};

export const getItemTimestamp = (item) => {
  if (!item) return 0;
  if (item.createdAt) return new Date(item.createdAt).getTime();
  if (item.datePosted) return new Date(item.datePosted).getTime();
  if (item.updatedAt) return new Date(item.updatedAt).getTime();
  const rawId = item._id || item.id;
  if (rawId && typeof rawId === "string" && rawId.length === 24) {
    const timestamp = parseInt(rawId.substring(0, 8), 16) * 1000;
    if (!isNaN(timestamp)) return timestamp;
  }
  return 0;
};

export const formatTimeAgo = (dateInput) => {
  if (!dateInput) return "Recently";
  const time = new Date(dateInput).getTime();
  if (isNaN(time) || time <= 0) return "Recently";

  const diffMs = Date.now() - time;
  if (diffMs < 0) return "Just now";

  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHour / 24);

  if (diffSec < 60) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
};

export const DEFAULT_OPPORTUNITIES = [
  {
    id: "default-1",
    _id: "default-1",
    title: "frontend Intern",
    type: "Internship",
    status: "Active",
    department: "Marketing",
    location: "Mumbai/Hybrid",
    workMode: "HYBRID",
    applicationsCount: 0,
    isInternship: true,
    createdAt: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "default-2",
    _id: "default-2",
    title: "frontend developer",
    type: "Job",
    status: "Active",
    department: "Engineering",
    location: "patna, Bihar",
    workMode: "REMOTE",
    applicationsCount: 0,
    isInternship: false,
    createdAt: new Date(Date.now() - 4 * 24 * 3600 * 1000 - 60000).toISOString(),
  },
];
