import React from "react";
import ContentStatsCards from "./components/ContentStatsCards";
import BannerManagement from "./components/BannerManagement";
import PlatformCommunication from "./components/PlatformCommunication";
import PricingModels from "./components/PricingModels";

const ContentManagement = () => {
    return (
        <div className="space-y-6">
            {/* Top 4 Stat Cards */}
            <ContentStatsCards />

            {/* Banner Management Section */}
            <BannerManagement />

            {/* Platform Communication Section */}
            <PlatformCommunication />

            {/* Pricing Models Section */}
            <PricingModels />
        </div>
    );
};

export default ContentManagement;
