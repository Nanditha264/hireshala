import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import AdminLayout from "../layouts/AdminLayout";
import Loader from "../components/Common_ui/Loader/Loader";

// Lazy-loaded Admin pages for maximum code splitting & performance
const NotFound = lazy(() => import("../pages/landing_page/NotFound/NotFound"));
const IndustryPartners = lazy(() => import("../pages/admin/Industry_Partners/Industry_Partners"));
const Dashboard = lazy(() => import("../pages/admin/Dashboard/Dashboard"));
const CorporateLaunchpad = lazy(() => import("../pages/admin/CorporateLaunchpad/CorporateLaunchpad"));
const EnrollLaunchpadProgram = lazy(() => import("../pages/admin/EnrollLaunchpadProgram/EnrollLaunchpadProgram"));
const ContentManagement = lazy(() => import("../pages/admin/ContentManagement/ContentManagement"));
const RecruiterManagement = lazy(() => import("../pages/admin/RecruiterManagement/RecruiterManagement"));
const Refund = lazy(() => import("../pages/admin/Dashboard/refund/Refund"));
const SupportTicketsPage = lazy(() => import("../pages/admin/Dashboard/supporttickets/SupportTicketsPage"));
const AddEmployer = lazy(() => import("../pages/admin/Dashboard/addemployer/AddEmployer"));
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
const PreJobControl = lazy(() => import("../pages/admin/PreJobControl/PreJobControl"));
const ManagerDashboard = lazy(() => import("../pages/hrmanagerportal/ManagerDashboard"));

const AdminRouter = () => {
  return (
    <Routes>
      {/* Common predictable /admin/login route is disabled to prevent automated guessing */}
      {/* Admin Layout (Pathless layout to avoid remounting on route transitions) */}
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="industry-partners" element={<IndustryPartners />} />
        <Route path="career-support" element={<CareerSupport />} />
        <Route path="recruiter-account-status" element={<RecruiterAccountStatus />} />
        <Route path="internship-posted-list" element={<InternshipPostListing />} />
        <Route path="job-posted-list" element={<JobsPostListing />} />
        <Route path="premium-internship-program" element={<EnquiryPremiumInternship />} />
        <Route path="contact-us-enquiries" element={<ContactUsEnquiries />} />
        <Route path="college-enquiries" element={<CollegeEnquiries />} />
        <Route path="tpo-college-list" element={<CollegeEnquiries />} />
        <Route path="company-enquiries" element={<CompanyEnquiries />} />
        <Route path="managed-hiring-enquiries" element={<CompanyEnquiries />} />
        <Route path="company-logo" element={<CompanyLogoManagement />} />
        <Route path="enroll-internship-program" element={<EnrollInternshipProgram />} />
        <Route path="corporate-launchpad-program" element={<CorporateLaunchpad />} />
        <Route path="enroll-launchpad-program" element={<EnrollLaunchpadProgram />} />
        <Route path="account-status-student" element={<StudentAccountStatus />} />
        <Route path="user-management" element={<StudentAccountStatus />} />
        <Route path="payment-management" element={<PaymentManagement />} />
        <Route path="managed-hiring" element={<ManagedHiring />} />
        <Route path="selection-tracker" element={<SelectionTracker />} />
        <Route path="recruiter-account-management" element={<RecruiterManagement />} />
        <Route path="role-and-permission" element={<RolePermission />} />
        <Route path="profile" element={<MyProfile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="pricing-controls" element={<PricingControls />} />
        <Route path="portal-settings/pricing-controls" element={<PricingControls />} />
        <Route path="total-sub-admin" element={<RoleandPermission />} />
        <Route path="dashboard/support-tickets" element={<SupportTicketsPage />} />
        <Route path="dashboard/add-employer" element={<AddEmployer />} />
        <Route path="pre-job-control" element={<PreJobControl />} />
        <Route path="manager-control" element={<ManagerControl />} />

        <Route path="dashboard/refunds" element={<Refund />} />
      </Route>
      <Route
        path="*"
        element={
          <Suspense fallback={<Loader fullscreen />}>
            <NotFound />
          </Suspense>
        }
      />
    </Routes>
  );
};

export default AdminRouter;
