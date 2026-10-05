import PlatformSettings from "../models/platformSettingsGeneral.model.js"; // adjust path to match your project
import ApiError from "../../../../utils/apiError.util.js"; // adjust path to match your project

const SETTINGS_KEY = "platform_settings";

export const getGeneralSettings = async () => {

    let settings = await PlatformSettings.findOne({ key: SETTINGS_KEY });

    // First-ever fetch — no settings document exists yet, create one with defaults
    if (!settings) {
        settings = await PlatformSettings.create({
            key: SETTINGS_KEY,
            general: {
                platformName: "HireShala", // sensible default, adjust as needed
            },
        });
    }

    return settings.general;

};

export const updateGeneralSettings = async (data, adminProfileId) => {

    const {
        platformName,
        platformTagline,
        supportEmail,
        contactNumber,
        officialWebsite,
        defaultPaginationLimit,
    } = data;

    const updateFields = {
        ...(platformName !== undefined && { "general.platformName": platformName }),
        ...(platformTagline !== undefined && { "general.platformTagline": platformTagline }),
        ...(supportEmail !== undefined && { "general.supportEmail": supportEmail }),
        ...(contactNumber !== undefined && { "general.contactNumber": contactNumber }),
        ...(officialWebsite !== undefined && { "general.officialWebsite": officialWebsite }),
        ...(defaultPaginationLimit !== undefined && { "general.defaultPaginationLimit": defaultPaginationLimit }),
        updatedBy: adminProfileId,
    };

    if (Object.keys(updateFields).length === 1) { // only updatedBy present — nothing real was sent
        throw new ApiError(400, "At least one field must be provided");
    }

    const settings = await PlatformSettings.findOneAndUpdate(
        { key: SETTINGS_KEY },
        { $set: updateFields },
        {
            new: true,
            upsert: true,
            runValidators: true,
        }
    );

    return settings.general;

};