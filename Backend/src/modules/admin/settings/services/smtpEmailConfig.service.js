
import PlatformSettings from "../models/platformSettingsGeneral.model.js"; // adjust path
import AdminProfile from "../models/adminProfile.model.js"; // adjust path
import ApiError from "../../../../utils/apiError.util.js"; // adjust path
import env from "../../../../config/env.config.js"; // adjust path
import { sendMail } from "../../../../services/email.service.js"; // adjust path

const SETTINGS_KEY = "platform_settings";

export const seedEmailSettingsFromEnv = async () => {

    const existing = await PlatformSettings.findOne({ key: SETTINGS_KEY });

    if (existing) {
        return; // already seeded — don't overwrite whatever is currently in Mongo
    }

    const result = await PlatformSettings.create({
        key: SETTINGS_KEY,
        general: {
            platformName: "HireShala",
            officialWebsite: "www.hireshala.com",
            supportEmail: "support@hireshala.com"
        },
    });

};

export const getEmailSettings = async () => {

    const smtpHost = env.SMTP_HOST || "Not configured";
    const smtpPort = env.SMTP_PORT || 587;
    const smtpSecure = env.SMTP_SECURE ? "TLS" : "NONE";

    const apiKey = env.SMTP_PASS || "";
    const apiKeyLastFour = apiKey.slice(-4);
    const apiKeyMasked = apiKey ? `SG.${"•".repeat(40)}${apiKeyLastFour}` : "Not configured";

    // Sender identity — derived live from the single Admin's profile, not a stored field
    const adminProfile = await AdminProfile.findOne().populate("userId", "email");
    const senderName = adminProfile?.name || env.MAIL_FROM_NAME || "HireShala Team";
    const senderEmail = adminProfile?.userId?.email || env.MAIL_FROM_ADDRESS || "no-reply@hireshala.com";

    // The only two fields that live in Mongo — set by the test-mail action, not by env
    let settings = await PlatformSettings.findOne({ key: SETTINGS_KEY });

    if (!settings) {
        settings = await PlatformSettings.create({ key: SETTINGS_KEY });
    }

    return {
        smtpHost,
        smtpPort,
        smtpSecure,
        smtpAuthenticated: settings.email?.smtpAuthenticated || false,
        smtpLastCheckedAt: settings.email?.smtpLastCheckedAt || null,
        senderIdentity: `${senderName} <${senderEmail}>`,
        apiKeyMasked,
    };

};

export const revealApiKey = async () => {

    const apiKey = env.SMTP_PASS;

    if (!apiKey) {
        throw new ApiError(404, "No API key is currently configured");
    }

    return { apiKey };

};

export const sendTestMail = async (adminEmail) => {

    try {
        const result = await sendMail({
            to: adminEmail,
            subject: "Test Email — HireShala SMTP Configuration",
            html: "<p>This is a test email confirming your SMTP relay is working correctly.</p>",
            text: "This is a test email confirming your SMTP relay is working correctly.",
        });

        await PlatformSettings.findOneAndUpdate(
            { key: SETTINGS_KEY },
            {
                $set: {
                    "email.smtpAuthenticated": true,
                    "email.smtpLastCheckedAt": new Date(),
                },
            },
            { upsert: true }
        );

        return { success: true, message: "Test email sent successfully", result };

    } catch (error) {

        await PlatformSettings.findOneAndUpdate(
            { key: SETTINGS_KEY },
            {
                $set: {
                    "email.smtpAuthenticated": false,
                    "email.smtpLastCheckedAt": new Date(),
                },
            },
            { upsert: true }
        );

        throw new ApiError(400, `Failed to send test email: ${error.message}`);

    }

};