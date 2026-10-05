 import ApiError from "../../../utils/apiError.util.js";
import { OTP_PURPOSE } from "../../../constants/otp.constant.js";

import {
    findUserById,
    findUserByEmailWithoutPassword,
    updateEmail
} from "../repositories/auth.repository.js";

import {
    getOtp,
    deleteOtp
} from "../../../utils/otpRedis.util.js";


export const changeEmailService = async (userId, newEmail) => {

    newEmail = newEmail.toLowerCase().trim();

    const user = await findUserById(userId);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Check whether new email is already registered
    const emailExists = await findUserByEmailWithoutPassword(newEmail);

    if (emailExists && emailExists._id.toString() !== user._id.toString()) {
        throw new ApiError(409, "Email already registered");
    }

    // Check OTP verified for NEW email
    const otpRecord = await getOtp(
        newEmail,
        OTP_PURPOSE.CHANGE_EMAIL
    );

    if (!otpRecord?.isVerified) {
        throw new ApiError(
            400,
            "Please verify OTP for your new email first"
        );
    }

    await updateEmail(userId, newEmail);

    // Delete OTP for NEW email
    await deleteOtp(
        newEmail,
        OTP_PURPOSE.CHANGE_EMAIL
    );

    return true;
};