import SubAdminProfile from "../../access-management/models/adminProfile.model.js";
import Session from "../models/session.model.js";
import ROLES from "../../../../constants/roles.constant.js";
import ApiError from "../../../../utils/apiError.util.js";

export const getSubAdminSessions = async () => {

    const sessions = await Session.find({
        userType: { $in: [ROLES.SUB_ADMIN] },
        isActive: true,
    })
        .sort({ lastActivityAt: -1 })
        .lean();

    if (sessions.length === 0) {
        return { data: [], meta: { totalSessions: 0 } };
    }

    const userIds = sessions.map((s) => s.userId);

    const subAdmins = await SubAdminProfile.find({ user: { $in: userIds } })
        .populate("role", "name")
        .lean();

    const subAdminMap = new Map(
        subAdmins.map((sa) => [sa.user.toString(), sa])
    );

    const data = sessions.map((session) => {
        const subAdmin = subAdminMap.get(session.userId.toString());

        return {
            sessionId: session._id,
            subAdminName: subAdmin?.fullName || "Unknown",
            subAdminRole: subAdmin?.role?.name || "Unknown",
            userType: session.userType,
            device: session.deviceName || "Unknown Device",
            browser: session.browser || "Unknown",
            os: session.os || "Unknown",
            ipAddress: session.ipAddress,
            location: `${session.location?.city || "Unknown"}, ${session.location?.country || "Unknown"}`,
            lastActivityAt: session.lastActivityAt,
        };
    });

    return {
        data,
        meta: {
            totalSessions: data.length,
        },
    };

};

export const revokeSubAdminSession = async (sessionId) => {

    if (!sessionId) {
        throw new ApiError(400, "Session ID is required");
    }

    const session = await Session.findOne({
        _id: sessionId,
        userType: ROLES.SUB_ADMIN,
    });

    if (!session) {
        throw new ApiError(404, "Session not found");
    }

    if (!session.isActive) {
        throw new ApiError(400, "Session is already inactive");
    }

    session.isActive = false;
    session.loggedOutAt = new Date();
    session.expiresAt = new Date(Date.now() + 60 * 1000); // shrink so TTL cleans it up soon

    await session.save();

    return {
        sessionId: session._id,
        revokedAt: session.loggedOutAt,
    };

};