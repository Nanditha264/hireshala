import { findUserById } from "../repositories/auth.repository.js";
import ApiError from "../../../utils/apiError.util.js";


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


    return {

        id:user._id,

        email:user.email,

        role:user.role,

        isEmailVerified:user.isEmailVerified,

        isActive:user.isActive,

        createdAt:user.createdAt

    };

};