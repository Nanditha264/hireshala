import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    include: ["src/**/*.test.{js,jsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      reportsDirectory: "coverage",
      reportOnFailure: true,
       include: [
      "src/services/college/**",
      "src/services/admin/CollegeEnquiryModal.jsx",
      "src/pages/admin/CollegeTpoEnquiries/**",
      "src/pages/Candidate/Dashboard/**",
      "src/pages/Candidate/Premium/CorporateLaunchpad/components/CorporateRegistrationModal.jsx",
      'src/pages/admin/PremiumJobsHrRecruiter/components/ExpiryDatePicker.jsx',
      "src/services/admin/corporate-launchpad-enrollments.js",
      "src/pages/admin/CorporateLaunchpadEnrollments/CorporateLaunchpadEnrollments.jsx",
      "src/pages/admin/CorporateLaunchpadEnrollments/components/**",
      "src/pages/admin/CorporateLaunchpadEnrollments/data/launchpadHelpers.js",
      "src/pages/Candidate/Premium/CorporateLaunchpad/CorporateLaunchpad.jsx",
      "src/pages/Candidate/Premium/CorporateLaunchpad/components/LaunchpadStatusCard.jsx",
      "src/pages/Candidate/Premium/CorporateLaunchpad/components/ProgramInvestment.jsx",
      "src/pages/Candidate/Premium/CorporateLaunchpad/components/TwelveMonthJourney.jsx",
      "src/pages/Candidate/Premium/CorporateLaunchpad/components/WhatYouBuild.jsx",
      "src/services/candidate/corporateLaunchpadServices.js",
      "src/services/student/corporateLaunchpadPayment.service.js",
      "src/pages/admin/PricingManagement/components/PricingCard.jsx",
    ],
      exclude: [
        "**/__tests__/**",
        "**/*.test.js",
        "**/*.test.jsx",
        "**/*.config.js",
      ],
    },
  },
});
