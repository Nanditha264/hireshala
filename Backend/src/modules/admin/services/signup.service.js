import {
	ReasonPhrases,
	StatusCodes,
} from 'http-status-codes';

import User from "../../auth/models/user.model.js";
import AdminProfile from "../settings/models/adminProfile.model.js";
import ROLES from "../../../constants/roles.constant.js";
import ApiError from "../../../utils/apiError.util.js";
import { sendOtp } from "../../auth/services/otp.service.js";
import { OTP_PURPOSE } from "../../../constants/otp.constant.js";
import { deleteOtp, getOtp } from "../../../utils/otpRedis.util.js";
import { createWelcomeNotification } from "../../notification/services/welcome-notification.service.js";


export const registerAdmin = async (data) => {
    const {
        organizationName,
        officialBusinessEmail,
        companyWebsite,
        country,
        stateProvince,
        fullName,
        designation,
        phone,
        email,
        password,
    } = data;

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedBusinessEmail = officialBusinessEmail.toLowerCase().trim();
    const normalizedPhone = phone.trim();

    // 1. Enforce Singleton Constraint: Ensure no AdminProfile exists in general
    const existingAdminProfileCount = await AdminProfile.countDocuments();
    if (existingAdminProfileCount > 0) {
        throw new ApiError(StatusCodes.CONFLICT, "A Super Admin has already been registered on this platform.", ReasonPhrases.CONFLICT);
    }

    // 2. Ensure user email doesn't exist already
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
        throw new ApiError(StatusCodes.CONFLICT, "User email already exists", ReasonPhrases.CONFLICT);
    }

    // 3. Verify Email and Phone OTP status
    const emailOtpData = await getOtp(normalizedBusinessEmail, OTP_PURPOSE.REGISTER);
    const phoneOtpData = await getOtp(normalizedPhone, OTP_PURPOSE.PHONE_VERIFICATION);

    if (!emailOtpData || !emailOtpData.isVerified) {
        throw new ApiError(StatusCodes.BAD_REQUEST, "Email not verified", ReasonPhrases.BAD_REQUEST);
    }

    if (!phoneOtpData || !phoneOtpData.isVerified) {
        throw new ApiError(StatusCodes.BAD_REQUEST, "Phone not verified", ReasonPhrases.BAD_REQUEST);
    }

    if (!emailOtpData || !phoneOtpData) {
        let message = "";

        if (!emailOtpData) {
            await sendOtp({ email: normalizedBusinessEmail, purpose: OTP_PURPOSE.REGISTER });
            message += "Verification OTP has been sent to your business email. ";
        }

        if (!phoneOtpData) {
            await sendOtp({ phone: normalizedPhone, purpose: OTP_PURPOSE.PHONE_VERIFICATION });
            message += "Verification OTP has been sent to your phone number. ";
        }

        throw new ApiError(StatusCodes.BAD_REQUEST, `${message.trim()} Please verify the OTP(s) before proceeding.`, ReasonPhrases.BAD_REQUEST);
    }

    // 5. Create User
    const createdUser = await User.create({
        email: normalizedEmail,
        password,
        role: ROLES.ADMIN,
        isEmailVerified: true,
    });

    // 6. Create AdminProfile
    const adminProfile = await AdminProfile.create({
        userId: createdUser._id,
        name: fullName.trim(),
        phone: normalizedPhone,
        designation: designation.trim(),
        organizationName: organizationName.trim(),
        officialBusinessEmail: normalizedBusinessEmail,
        companyWebsite: companyWebsite ? companyWebsite.trim() : "",
        country: country.trim(),
        stateProvince: stateProvince.trim(),
        email: normalizedEmail,
    });

    await createWelcomeNotification(createdUser, { source: "admin-signup" });

    // 7. Cleanup OTPs
    await deleteOtp(normalizedBusinessEmail, OTP_PURPOSE.REGISTER);
    await deleteOtp(normalizedPhone, OTP_PURPOSE.PHONE_VERIFICATION);

    return {
        user: {
            id: createdUser._id,
            email: createdUser.email,
            role: createdUser.role,
            isEmailVerified: createdUser.isEmailVerified,
            isActive: createdUser.isActive,
        },
        adminProfile,
    };
};
