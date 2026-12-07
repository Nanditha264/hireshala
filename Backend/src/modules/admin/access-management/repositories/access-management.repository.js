import SubAdminProfile from "../models/adminProfile.model.js";
import Role from "../models/role.model.js";
import User from "../../../auth/models/user.model.js";

export const createRole = (payload) => Role.create(payload);
export const findRoleById = (id) => Role.findById(id);
export const findRoleByName = (name) => Role.findOne({ name });
export const findRoles = () => Role.find().sort(
  { 
  isSystemRole: -1, 
  name: 1 
}).lean();
export const updateRoleById = (id, payload) => Role.findByIdAndUpdate(id, payload, 
  { new: true,
     runValidators: true
     });
export const deleteRoleById = (id) => Role.findByIdAndDelete(id);
export const countProfilesByRole = (role) => SubAdminProfile.countDocuments({ role });
export const getAccessStats = async () => {
  const [totalRoles, activeSubAdmins, inactiveSubAdmins, permissionCounts] = await Promise.all([
    Role.countDocuments(),
    SubAdminProfile.countDocuments({ isActive: true }),
    SubAdminProfile.countDocuments({ isActive: false }),
    SubAdminProfile.aggregate([{
      $unwind: "$permissions" }, 
      { $unwind: "$permissions.actions" }, 
      { $count: "total" }]),
  ]);
  return { totalRoles, activeSubAdmins, inactiveSubAdmins, 
    totalSubAdmins: activeSubAdmins + inactiveSubAdmins,
    totalPermissionAssignments: permissionCounts[0]?.total || 0 };
};
export const createUser = (payload) => User.create(payload);
export const findUserByEmail = (email) => User.findOne({ email: String(email || "").toLowerCase() });
export const updateUserById = async (id, payload) =>
   {
  const user = await User.findById(id).select("+password");
  if (!user) return null;
  Object.assign(user, payload);
  return user.save();
};

export const deleteUserById = (id) => User.findByIdAndDelete(id);

export const createProfile = (payload) => SubAdminProfile.create(payload);

export const findProfileById = (id) => SubAdminProfile.findById(id).populate
("user", "email isActive lastLogin createdAt").populate("role", "name description");
export const findProfileByUserId = (userId) => SubAdminProfile.findOne({ user: userId })
  .select("isActive expiryDate role permissions canExportCsv")
  .lean();
export const updateProfileById = (id, payload) => SubAdminProfile.findByIdAndUpdate(id, payload,
  {
     new: true,
   runValidators: true
  }).populate("user", "email isActive lastLogin createdAt").populate("role", "name description");

export const deleteProfileById = (id) => SubAdminProfile.findByIdAndDelete(id);

export const findProfiles = async ({ search, role, status, page, limit }) => {
  const query = {};
  
  if (role) query.role = role;
  if (typeof status === "boolean") 
    query.isActive = status;
  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
    const regex = new RegExp(escaped, "i");
    const [roles, users] = await Promise.all([
      Role.find({ name: regex }).select("_id").lean(),
      User.find({ email: regex }).select("_id").lean(),
    ]);
    query.$or = [
      { fullName: regex },
      { role: { $in: roles.map((r) => r._id) } },
      { user: { $in: users.map((u) => u._id) } },
    ];
  }
 
  const skip = (page - 1) * limit;
  const [profiles, total] = await Promise.all([
    SubAdminProfile.find(query).populate("user", "email isActive lastLogin createdAt").populate
    ("role", "name description").sort(
      { 
      createdAt: -1 }).skip(skip).limit(limit).lean(),
    SubAdminProfile.countDocuments(query),
  ]);
 
  return { profiles, total };
};

export const updateProfilesPermissionsByRole = (roleId, permissions) =>
  SubAdminProfile.updateMany({ role: roleId }, { $set: { permissions } });
