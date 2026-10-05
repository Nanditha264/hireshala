import AdminProfile from "../models/adminProfile.model.js";
import User from "../../../auth/models/user.model.js";
import Session from "../models/session.model.js";
import ApiError from "../../../../utils/apiError.util.js";
import { comparePassword } from "../../../../utils/password.util.js";

export const getAdminProfile = async (userId) => {

    const adminProfile = await AdminProfile.findOne({ userId }).populate(
        "userId",
        "email role isActive lastLogin"
    );

    if (!adminProfile) {
        throw new ApiError(404, "Admin profile not found");
    }

    return {
        id: adminProfile._id,
        name: adminProfile.name,
        email: adminProfile.userId.email,
        phone: adminProfile.phone,
        designation: adminProfile.designation,
        organizationName: adminProfile.organizationName,
        officialBusinessEmail: adminProfile.officialBusinessEmail,
        companyWebsite: adminProfile.companyWebsite,
        country: adminProfile.country,
        stateProvince: adminProfile.stateProvince,
        avatarUrl: adminProfile.avatarUrl,
        role: adminProfile.userId.role,
        isActive: adminProfile.userId.isActive,
        lastLogin: adminProfile.userId.lastLogin,
        twoFactorEnabled: adminProfile.twoFactorEnabled,
        passwordUpdatedAt: adminProfile.passwordUpdatedAt, // raw timestamp — frontend computes "14 days ago"
        createdAt: adminProfile.createdAt,
        updatedAt: adminProfile.updatedAt,
    };

};

export const updateAdminProfile = async (userId, data) => {

    const { name, phone, avatarUrl, designation, organizationName, officialBusinessEmail, companyWebsite, country, stateProvince } = data;
    const adminProfile = await AdminProfile.findOneAndUpdate(
        { userId },
        {
            $set: {
                ...(name && { name }),
                ...(phone && { phone }),
                ...(avatarUrl !== undefined && { avatarUrl }),
                ...(designation && { designation }),
                ...(organizationName && { organizationName }),
                ...(officialBusinessEmail && { officialBusinessEmail }),
                ...(companyWebsite !== undefined && { companyWebsite }),
                ...(country && { country }),
                ...(stateProvince && { stateProvince }),
            },
        },
        { new: true, runValidators: true }
    );

    if (!adminProfile) {
        throw new ApiError(404, "Admin profile not found");
    }

    return {
        id: adminProfile._id,
        name: adminProfile.name,
        phone: adminProfile.phone,
        avatarUrl: adminProfile.avatarUrl,
        designation: adminProfile.designation,
        organizationName: adminProfile.organizationName,
        officialBusinessEmail: adminProfile.officialBusinessEmail,
        companyWebsite: adminProfile.companyWebsite,
        country: adminProfile.country,
        stateProvince: adminProfile.stateProvince,
    };

};

export const changeAdminPassword = async (userId, currentPassword, newPassword) => {

    if (!currentPassword || !newPassword) {
        throw new ApiError(400, "Current password and new password are required");
    }

    if (newPassword.length < 8) {
        throw new ApiError(400, "New password must be at least 8 characters");
    }

    const user = await User.findById(userId).select("+password");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
        throw new ApiError(400, "Current password is incorrect");
    }

    const isSamePassword = await comparePassword(newPassword, user.password);

    if (isSamePassword) {
        throw new ApiError(400, "New password must be different from current password.");
    }

    user.password = newPassword;
    await user.save();

    await AdminProfile.findOneAndUpdate(
        { userId },
        { passwordUpdatedAt: new Date() }
    );

    // Security best practice: revoke all active sessions on password change,
    // forcing re-login everywhere except the current request
    await Session.updateMany(
        { userId, isActive: true },
        {
            isActive: false,
            loggedOutAt: new Date(),
            expiresAt: new Date(Date.now() + 60 * 1000),
        }
    );

    return { message: "Password changed successfully. Please log in again." };

};

export const toggleTwoFactor = async (userId, enable) => {

    if (typeof enable !== "boolean") {
        throw new ApiError(400, "enable must be true or false");
    }

    const adminProfile = await AdminProfile.findOneAndUpdate(
        { userId },
        { twoFactorEnabled: enable },
        { new: true }
    );

    if (!adminProfile) {
        throw new ApiError(404, "Admin profile not found");
    }

    return { twoFactorEnabled: adminProfile.twoFactorEnabled };

};
