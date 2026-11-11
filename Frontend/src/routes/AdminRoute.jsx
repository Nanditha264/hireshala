import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import Loader from "../components/Common_ui/Loader/Loader";

const NotFound = lazy(() => import("../pages/landing_page/NotFound/NotFound"));
const Dashboard = lazy(() => import("../pages/admin/Dashboard/Dashboard"));
const CorporateLaunchpad = lazy(() => import("../pages/admin/CorporateLaunchpad/CorporateLaunchpad"));
const EnrollLaunchpadProgram = lazy(() => import("../pages/admin/EnrollLaunchpadProgram/EnrollLaunchpadProgram"));
const RecruiterManagement = lazy(() => import("../pages/admin/RecruiterManagement/RecruiterManagement"));
const Refund = lazy(() => import("../pages/admin/Dashboard/refund/Refund"));
const InternshipPostListing = lazy(() => import("../pages/admin/PostedInternshipListing/InternshipPostListing"));
const StudentAccountStatus = lazy(() => import("../pages/admin/StudentManagement/StudentAccountStatus"));
const Settings = lazy(() => import("../pages/admin/Settings/Settings"));
const PaymentManagement = lazy(() => import("../pages/admin/PaymentManagement/PaymentManagement"));
const CareerSupport = lazy(() => import("../pages/admin/CareerSupport/CareerSupport"));
const MyProfile = lazy(() => import("../pages/admin/MyProfile/MyProfile"));
const JobsPostListing = lazy(() => import("../pages/admin/PostedJobsListing/JobsPostListing"));
const RecruiterAccountStatus = lazy(() => import("../pages/admin/RecruiterAccountStatus/RecruiterAccountStatus"));
const EnquiryPremiumInternship = lazy(() => import("../pages/admin/EnquiryPremiumInternship/EnquiryPage"));
const ContactUsEnquiries = lazy(() => import("../pages/admin/ContactUsEnquiries/ContactUsEnquiries"));
const CollegeEnquiries = lazy(() => import("../pages/admin/CollegeEnquiries/CollegeEnquiries"));
const CompanyEnquiries = lazy(() => import("../pages/admin/CompanyEnquiries/CompanyEnquiries"));
const CompanyLogoManagement = lazy(() => import("../pages/admin/CompanyLogo/CompanyLogoManagement"));
const EnrollInternshipProgram = lazy(() => import("../pages/admin/EnrollInternship/EnrollInternshipProgram"));
const RoleandPermission = lazy(() => import("../pages/admin/RoleAndPermission/RoleAndPermissionSecond"));
const RolePermission = lazy(() => import("../pages/admin/RoleAndPermission/RoleAndPermssionfirst"));
const ManagedHiring = lazy(() => import("../pages/admin/managedhiring/ManagedHiring"));
const SelectionTracker = lazy(() => import("../pages/admin/SelectionTracker/SelectionTracker"));
const PricingControls = lazy(() => import("../pages/admin/PricingControls/PricingControls"));
const ManagerControl = lazy(() => import("../pages/admin/managercontrol/ManagerControl"));
const ManagerDashboard = lazy(() => import("../pages/hrmanagerportal/ManagerDashboard"));

const withSuspense = (element) => (
  <Suspense fallback={<Loader />}>{element}</Suspense>
);

const AdminRouter = () => {
  return (
    <Routes>
      {/* Admin Layout (Pathless layout to avoid remounting on route transitions) */}
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={withSuspense(<Dashboard />)} />
        <Route path="career-support" element={withSuspense(<CareerSupport />)} />
        <Route path="recruiter-account-status" element={withSuspense(<RecruiterAccountStatus />)} />
        <Route path="internship-posted-list" element={withSuspense(<InternshipPostListing />)} />
        <Route path="job-posted-list" element={withSuspense(<JobsPostListing />)} />
        <Route path="premium-internship-program" element={withSuspense(<EnquiryPremiumInternship />)} />
        <Route path="contact-us-enquiries" element={withSuspense(<ContactUsEnquiries />)} />
        <Route path="college-enquiries" element={withSuspense(<CollegeEnquiries />)} />
        <Route path="tpo-college-list" element={withSuspense(<CollegeEnquiries />)} />
        <Route path="company-enquiries" element={withSuspense(<CompanyEnquiries />)} />
        <Route path="managed-hiring-enquiries" element={withSuspense(<CompanyEnquiries />)} />
        <Route path="company-logo" element={withSuspense(<CompanyLogoManagement />)} />
        <Route path="enroll-internship-program" element={withSuspense(<EnrollInternshipProgram />)} />
        <Route path="corporate-launchpad-program" element={withSuspense(<CorporateLaunchpad />)} />
        <Route path="enroll-launchpad-program" element={withSuspense(<EnrollLaunchpadProgram />)} />
        <Route path="account-status-student" element={withSuspense(<StudentAccountStatus />)} />
        <Route path="user-management" element={withSuspense(<StudentAccountStatus />)} />
        <Route path="payment-management" element={withSuspense(<PaymentManagement />)} />
        <Route path="managed-hiring" element={withSuspense(<ManagedHiring />)} />
        <Route path="selection-tracker" element={withSuspense(<SelectionTracker />)} />
        <Route path="recruiter-account-management" element={withSuspense(<RecruiterManagement />)} />
        <Route path="role-and-permission" element={withSuspense(<RolePermission />)} />
        <Route path="profile" element={withSuspense(<MyProfile />)} />
        <Route path="settings" element={withSuspense(<Settings />)} />
        <Route path="pricing-controls" element={withSuspense(<PricingControls />)} />
        <Route path="portal-settings/pricing-controls" element={withSuspense(<PricingControls />)} />
        <Route path="total-sub-admin" element={withSuspense(<RoleandPermission />)} />
        <Route path="manager-control" element={withSuspense(<ManagerControl />)} />
        <Route path="hr-manager" element={withSuspense(<ManagerDashboard />)} />
        <Route path="dashboard/refunds" element={withSuspense(<Refund />)} />
      </Route>
      <Route path="*" element={withSuspense(<NotFound />)} />
    </Routes>
  );
};

export default AdminRouter;
