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
    if (user.role === ROLES.SUB_ADMIN) {
        const subAdminProfile = await SubAdminProfile.findOne({ user: user._id })
            .select("canExportCsv")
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

        createdAt:user.createdAt

    };

};