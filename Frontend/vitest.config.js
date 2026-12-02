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
      "src/components/Common_ui/Select/**",
"src/pages/admin/InternshipProgramEnrollments/**",
"src/services/admin/internship-program-enrollments.js",
"src/pages/admin/CareerSupportTickets/**",
"src/services/admin/career-support-tickets.js",
"src/pages/admin/CareerSupportEnrollments/**",
"src/services/admin/career-support-enrollments.js",
"src/pages/Candidate/CareerGuidance/Components/CareerSupportPlanCards.jsx",
"src/pages/admin/PricingManagement/components/PricingCard.jsx",
      "src/pages/landing_page/GrievanceRedressal/**",
      "src/pages/landing_page/PrivacyPolicy/**",
      "src/pages/landing_page/TermsAndServices/**",
      "src/components/layout/Footer/Footer.jsx",
      "src/routes/PublicRoute.jsx",
      "src/pages/admin/SubAdminManagement/**",
      "src/utils/helper/roleUtils.js",
      "src/routes/authUtils.js",
      "src/services/admin/admin-auth.js",
      "src/utils/privateApi.js",
      "src/routes/AdminRoute.jsx",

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
