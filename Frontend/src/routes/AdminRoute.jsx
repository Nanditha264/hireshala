import { Routes, Route } from "react-router-dom";
import React, { Suspense } from "react";
import NotFound from "../pages/landing_page/NotFound/NotFound";
import AdminLayout from "../layouts/AdminLayout";
import Loader from "../components/Common_ui/Loader/Loader";
import IndustryPartners from "../pages/admin/Industry_Partners/Industry_Partners";
import Dashboard from "../pages/admin/Dashboard/Dashboard";
import CorporateLaunchpad from "../pages/admin/CorporateLaunchpad/CorporateLaunchpad";
import EnrollLaunchpadProgram from "../pages/admin/EnrollLaunchpadProgram/EnrollLaunchpadProgram";
import ContentManagement from "../pages/admin/ContentManagement/ContentManagement";
import RecruiterManagement from "../pages/admin/RecruiterManagement/RecruiterManagement";
import Refund from "../pages/admin/Dashboard/refund/Refund";
import SupportTicketsPage from "../pages/admin/Dashboard/supporttickets/SupportTicketsPage";
import AddEmployer from "../pages/admin/Dashboard/addemployer/AddEmployer";
import InternshipPostListing from "../pages/admin/PostedInternshipListing/InternshipPostListing";
import StudentAccountStatus from "../pages/admin/StudentManagement/StudentAccountStatus";
import Settings from "../pages/admin/Settings/Settings";
import PaymentManagement from "../pages/admin/PaymentManagement/PaymentManagement";
import CareerGuidance from "../pages/admin/CareerGuidance/CareerGuidance";
import MyProfile from "../pages/admin/MyProfile/MyProfile";

const JobsPostListing = React.lazy(
  () => import("../pages/admin/PostedJobsListing/JobsPostListing"),
);
const RecruiterAccountStatus = React.lazy(
  () => import("../pages/admin/RecruiterAccountStatus/RecruiterAccountStatus"),
);
const EnquiryPremiumInternship = React.lazy(
  () => import("../pages/admin/EnquiryPremiumInternship/EnquiryPage"),
);
const EnrollInternshipProgram = React.lazy(
  () => import("../pages/admin/EnrollInternship/EnrollInternshipProgram"),
);
import RoleandPermission from "../pages/admin/RoleAndPermission/RoleAndPermissionSecond";
import RolePermission from "../pages/admin/RoleAndPermission/RoleAndPermssionfirst";
const AdminRouter = () => {
  return (
    <Suspense fallback={<Loader fullscreen />}>
      <Routes>
        {/* Admin Layout */}
        <Route path="/" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route
            path="industry-partners"
            element={
              <div>
                <IndustryPartners />
              </div>
            }
          />
          <Route path="content-management" element={<ContentManagement />} />
          <Route path="career-guidance" element={<CareerGuidance />} />
          <Route
            path="recruiter-account-status"
            element={<RecruiterAccountStatus />}
          />
          {/* =========================================================================
                        Changes added by Masood:
                        - Route for Internship Posted List
                       ========================================================================= */}
          <Route
            path="internship-posted-list"
            element={<InternshipPostListing />}
          />
          <Route path="job-posted-list" element={<JobsPostListing />} />
          <Route
            path="premium-internship-program"
            element={<EnquiryPremiumInternship />}
          />
          <Route
            path="enroll-internship-program"
            element={<EnrollInternshipProgram />}
          />
          <Route
            path="corporate-launchpad-program"
            element={<CorporateLaunchpad />}
          />
          <Route
            path="enroll-launchpad-program"
            element={<EnrollLaunchpadProgram />}
          />
          <Route
            path="account-status-student"
            element={<StudentAccountStatus />}
          />
          <Route path="payment-management" element={<PaymentManagement />} />
          <Route
            path="recruiter-account-management"
            element={<RecruiterManagement />}
          />
          <Route path="role-and-permission" element={<RolePermission />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="total-sub-admin" element={<RoleandPermission />} />
          <Route path="dashboard/support-tickets" element={<SupportTicketsPage />} />
          <Route path="dashboard/add-employer" element={<AddEmployer />} />
          <Route path="dashboard/refunds" element={<Refund />} />
          <Route path="dashboard/add-job-post" element={<div>add job </div>} />
          <Route
            path="dashboard/add-internship-post"
            element={<div>add-internship-post </div>}
          />
          <Route path="dashboard/announcements" element={<div>announcements </div>} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AdminRouter;
