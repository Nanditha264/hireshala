import { findUserById } from "../repositories/auth.repository.js";
import ApiError from "../../../utils/apiError.util.js";
import ROLES from "../../../constants/roles.constant.js";
import SubAdminProfile from "../../admin/access-management/models/adminProfile.model.js";


export const getCurrentUser = async(userId)=>{

    if(!userId){

        throw new ApiError(
            401,
            "Unauthorized user"
        );

    }


    const user = await findUserById(userId);


    if(!user){

        throw new ApiError(
            404,
            "User not found"
        );

    }


    let canExportCsv;
    let subAdminProfile = null;
    if (user.role === ROLES.SUB_ADMIN) {
        subAdminProfile = await SubAdminProfile.findOne({ user: user._id })
            .select("canExportCsv permissions expiryDate fullName")
            .lean();
        canExportCsv = Boolean(subAdminProfile?.canExportCsv);
    }

    return {

        id:user._id,

        email:user.email,

        role:user.role,

        isEmailVerified:user.isEmailVerified,

        isActive:user.isActive,

        ...(canExportCsv !== undefined ? { canExportCsv } : {}),

        // Sub-admins rely on these fields to render only the sidebar
        // sections they were granted (see the admin portal layout).
        ...(subAdminProfile ? {
            fullName: subAdminProfile.fullName,
            permissions: subAdminProfile.permissions || [],
            expiryDate: subAdminProfile.expiryDate || null,
        } : {}),

        createdAt:user.createdAt

    };

};