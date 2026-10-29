
import React, { memo } from "react";
import { LayoutDashboard } from "lucide-react";
import { AdminPageHeader } from "../../../components/admin/common";
import ContentStatsCards from "./components/ContentStatsCards";
import BannerManagement from "./components/BannerManagement";
import PlatformCommunication from "./components/PlatformCommunication";
import PricingModels from "./components/PricingModels";

const ContentManagement = () => {
  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      {/* Top Page Header */}
      <AdminPageHeader
        title="Content Management"
        subtitle="Manage landing page banners, platform announcements, and synchronized pricing models."
        icon={LayoutDashboard}
      />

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

export default memo(ContentManagement);
