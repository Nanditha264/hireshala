import { Suspense, lazy } from "react";
import {
  Route,
  Routes,
  Navigate,
  useParams,
  useSearchParams,
  useLocation,
} from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import CandidateLayout from "../layouts/CandidateLayout";
import ProtectedRoute, { GuestRoute } from "./ProtectedRoute";
import { isTokenValid, getUserRole, getRoleDashboard } from "./authUtils";
import Loader from "../components/Common_ui/Loader/Loader";
import { tokenStorage } from "../utils/helper/tokenStorage";
import CollageTpo from "../pages/landing_page/collage&tpo/CollageTpo";

// Helper Guard to redirect logged-in users away from landing pages directly to their portal
const PublicRouteGuard = ({ element, targetType = "dashboard" }) => {
  const token = tokenStorage.getToken();
  if (token && isTokenValid(token)) {
    const activeRole = String(getUserRole() || "").toLowerCase();
    if (
      activeRole === "recruiter" ||
      activeRole === "employer" ||
      activeRole === "company" ||
      activeRole === "managed_hiring_recruiter" ||
      activeRole === "managed-hiring" ||
      activeRole === "managed_recruiter"
    ) {
      return (
        <Navigate
          to={getRoleDashboard(activeRole) || "/recruiter/dashboard"}
          replace
        />
      );
    }
    if (activeRole === "admin" || activeRole === "sub-admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }
    if (activeRole === "candidate" || activeRole === "student") {
      if (targetType === "internships") {
        return <Navigate to="/student/opportunities/internship" replace />;
      }
      if (targetType === "jobs") {
        return <Navigate to="/student/opportunities/job" replace />;
      }
      return <Navigate to="/student/dashboard" replace />;
    }
  }
  return element;
};

// 1. Lazy Loaded Landing Page Components
const Home = lazy(() => import("../pages/landing_page/Home/Home"));
const InternshipList = lazy(
  () => import("../pages/landing_page/Internships/InternshipList"),
);
const InternshipDetails = lazy(
  () => import("../pages/landing_page/Internships/InternshipDetails"),
);
const Jobs = lazy(() => import("../pages/landing_page/Jobs/JobsList"));
const JobDetails = lazy(() => import("../pages/landing_page/Jobs/JobDetails"));
const PremiumInternship = lazy(
  () => import("../pages/landing_page/Premium/PremiumInternship"),
);
const CorporateLaunchpadLanding = lazy(
  () =>
    import("../pages/Candidate/Premium/CorporateLaunchpad/CorporateLaunchpad"),
);
const ManagedHiringList = lazy(
  () => import("../pages/landing_page/managedhiring/ManagedHiringList"),
);
const PremiumOpportunityDetails = lazy(
  () => import("../pages/landing_page/managedhiring/PremiumOpportunityDetails"),
);
const NotFound = lazy(() => import("../pages/landing_page/NotFound/NotFound"));

// 2. Lazy Loaded Recruiter Auth Components
const RecruiterLogin = lazy(
  () => import("../pages/auth/RecruiterLogin/RecruiterLogin"),
);
const AdminLogin = lazy(
  () => import("../pages/auth/AdminLogin/AdminLogin"),
);
const RecruiterSignup = lazy(
  () => import("../pages/auth/RecruiterSignup/RecruiterSignup"),
);
const RecruiterEmailVerification = lazy(
  () =>
    import("../pages/auth/RecruiterEmailVerification/RecruiterEmailVerification"),
);

// 3. Lazy Loaded Candidate Auth & Verification Components
const CandidateLogin = lazy(
  () => import("../pages/auth/CandidateLogin/CandidateLogin"),
);
const CandidateSignup = lazy(
  () => import("../pages/auth/CandidateSignup/CandidateSignup"),
);
const CandidateVerification = lazy(
  () => import("../pages/auth/CandidateSignup/CandidateVerification"),
);
const StudentEmailVerification = lazy(
  () => import("../pages/auth/UpdateEmail/StudentEmailVerification"),
);

// 4. Lazy Loaded Candidate Onboarding Components
const PersonalInfo = lazy(
  () => import("../pages/Candidate/Onboarding/steps/PersonalInfo"),
);
const AcademicCredentials = lazy(
  () => import("../pages/Candidate/Onboarding/steps/AcademicCredentials"),
);
const ResumeUpload = lazy(
  () => import("../pages/Candidate/Onboarding/steps/ResumeUpload"),
);
const WorkExperience = lazy(
  () => import("../pages/Candidate/Onboarding/steps/WorkExperience"),
);
const CareerPreferences = lazy(
  () => import("../pages/Candidate/Onboarding/steps/CareerPreferences"),
);

// 5. Lazy Loaded Student Post-Login & Dashboard Components
const CandidateDashboard = lazy(
  () => import("../pages/Candidate/Dashboard/Dashboard"),
);
const StudentPostLoginDashboard = lazy(
  () => import("../pages/Candidate/Dashboard/Dashboard"),
);
const Settings = lazy(() => import("../pages/Candidate/Settings/Settings"));
const CareerGuidance = lazy(
  () => import("../pages/Candidate/CareerGuidance/CareerGuidance"),
);
const BookingTimeline = lazy(
  () => import("../pages/Candidate/CareerGuidance/BookingTimeline"),
);
const CareerSupportDashboard = lazy(
  () => import("../pages/Candidate/CareerGuidance/CareerSupportDashboard"),
);

const PlaceholderBlankPage = lazy(
  () => import("../pages/Candidate/Dashboard/component/PlaceholderBlankPage"),
);
const StudentInternshipList = lazy(
  () => import("../pages/Candidate/Internships/StudentInternshipList"),
);
const ManagedHiring = lazy(
  () => import("../pages/Candidate/managedhiring/ManagedHiring"),
);
const PremiumOpportunitiesBrowse = lazy(
  () => import("../pages/Candidate/managedhiring/PremiumOpportunitiesBrowse"),
);
const CorporateLaunchpad = lazy(
  () =>
    import("../pages/Candidate/Premium/CorporateLaunchpad/CorporateLaunchpad"),
);
const StudentJobOpenings = lazy(
  () => import("../pages/Candidate/Jobs/StudentJobOpenings"),
);
const InternshipsBrowse = lazy(
  () =>
    import("../pages/Candidate/Internships/ExploreInternship/InternshipsBrowse"),
);
const Job = lazy(() => import("../pages/Candidate/Jobs/ExploreJob/Job"));
const StudentInternshipProgram = lazy(
  () =>
    import("../pages/Candidate/Premium/PremiumInternshipProgram/StudentInternshipProgram"),
);
const InternshipEnrollmentDashboard = lazy(
  () =>
    import(
      "../pages/Candidate/Premium/PremiumInternshipProgram/InternshipEnrollmentDashboard"
    ),
);
const PremiumInternshipApplicationForm = lazy(
  () =>
    import("../pages/Candidate/Premium/PremiumInternshipProgram/PremiumInternshipApplicationForm"),
);
const MyProfile = lazy(() => import("../pages/Candidate/Profile/MyProfile"));
const NotificationPage = lazy(
  () => import("../pages/Candidate/Notifications/NotificationPage"),
);
const ApplyInternship = lazy(
  () =>
    import("../pages/Candidate/Internships/ApplyInternship/ApplyInternship"),
);
const ApplyJobs = lazy(
  () => import("../pages/Candidate/Jobs/ApplyJobs/ApplyJobs"),
);
const Application = lazy(
  () => import("../pages/Candidate/Applications/Application"),
);
const ApplicationDetail = lazy(
  () => import("../pages/Candidate/Applications/ApplicationDetail"),
);

// Helper Redirect Components with query and parameter support
const ExploreOpportunityRedirect = () => {
  const { slug, id } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const target = id || slug || searchParams.get("id") || searchParams.get("slug") || location.state?.selectedSlug;

  return (
    <Navigate
      to={target ? `/student/opportunities/internship/${target}` : "/student/opportunities/internship"}
      replace
      state={{ selectedSlug: target, ...(location.state || {}) }}
    />
  );
};

const ExploreJobRedirect = () => {
  const { slug, id } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const target = id || slug || searchParams.get("id") || searchParams.get("slug") || location.state?.selectedSlug;

  return (
    <Navigate
      to={target ? `/student/opportunities/job/${target}` : "/student/opportunities/job"}
      replace
      state={{ selectedSlug: target, ...(location.state || {}) }}
    />
  );
};

const ExploreOpportunityApplyRedirect = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const target = id || searchParams.get("id") || searchParams.get("slug");

  return (
    <Navigate
      to={target ? `/student/opportunities/internship/${target}/apply` : "/student/opportunities/internship/apply"}
      replace
      state={{ selectedSlug: target }}
    />
  );
};

const ExploreJobApplyRedirect = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const target = id || searchParams.get("id") || searchParams.get("slug");

  return (
    <Navigate
      to={target ? `/student/opportunities/job/${target}/apply` : "/student/opportunities/job/apply"}
      replace
      state={{ selectedSlug: target }}
    />
  );
};

const PublicRoute = () => {
  return (
    <Suspense fallback={<Loader fullscreen />}>
      <Routes>
        {/* ================= SECTION 1: PUBLIC LANDING PAGES ================= */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<PublicRouteGuard element={<Home />} targetType="dashboard" />} />
          <Route path="/internships" element={<PublicRouteGuard element={<InternshipList />} targetType="internships" />} />
          <Route
            path="/internships/explore-internship"
            element={<PublicRouteGuard element={<InternshipDetails />} targetType="internships" />}
          />
          <Route path="/internships/:slug" element={<PublicRouteGuard element={<InternshipDetails />} targetType="internships" />} />
          <Route
            path="/premium-opportunities"
            element={<ManagedHiringList />}
          />
          <Route
            path="/premium-opportunities/job/:slug"
            element={<PremiumOpportunityDetails />}
          />
          <Route
            path="/premium-opportunities/internship/:slug"
            element={<PremiumOpportunityDetails />}
          />
          <Route
            path="/premium-opportunities/:type/:slug"
            element={<PremiumOpportunityDetails />}
          />
          <Route
            path="/premium-opportunities/:slug"
            element={<PremiumOpportunityDetails />}
          />
          <Route path="/jobs" element={<PublicRouteGuard element={<Jobs />} targetType="jobs" />} />
          <Route path="/jobs/Explore-job" element={<PublicRouteGuard element={<JobDetails />} targetType="jobs" />} />
          <Route path="/jobs/explore-job" element={<PublicRouteGuard element={<JobDetails />} targetType="jobs" />} />
          <Route path="/jobs/:slug" element={<PublicRouteGuard element={<JobDetails />} targetType="jobs" />} />
          <Route path="/colleges&tpos" element={<PublicRouteGuard element={<CollageTpo />} targetType="dashboard" />} />

          <Route path="/grievance-redressal" element={<div>grievance-redressal</div>} />

          <Route path="/privacy-policy" element={<div>privacy-policy</div>} />

          <Route path="/terms&services" element={<div>terms&services</div>} />


          <Route
            path="/premium"
            element={<Navigate to="/premium/internship" replace />}
          />
          <Route path="/premium/internship" element={<PremiumInternship />} />
          <Route
            path="/premium/corporate-launchpad"
            element={<CorporateLaunchpadLanding />}
          />
        </Route>

        {/* ================= SECTION 2: AUTHENTICATION PAGES ================= */}
        <Route element={<GuestRoute />}>
          {/* Super Admin Secret Route (Unguessable & Anti-Crawl) */}
          <Route
            path={import.meta.env.VITE_SUPER_ADMIN_ROUTE || "/hs-secure-root-9874/login"}
            element={<AdminLogin />}
          />

          {/* Recruiter Auth */}
          <Route path="/recruiter-login" element={<RecruiterLogin />} />
          <Route path="/recruiter-signup" element={<RecruiterSignup />} />
          <Route
            path="/recruiter-email-verification"
            element={<RecruiterEmailVerification />}
          />

          {/* Candidate Auth */}
          <Route path="/candidate-login" element={<CandidateLogin />} />
          <Route path="/student-login" element={<CandidateLogin />} />
          <Route path="/candidate-signup" element={<CandidateSignup />} />
          <Route path="/student-signup" element={<CandidateSignup />} />
          <Route
            path="/candidate-signup/verify"
            element={<CandidateVerification />}
          />
          <Route
            path="/student-email-verification"
            element={<StudentEmailVerification />}
          />
        </Route>

        {/* ================= SECTION 3: PROTECTED CANDIDATE / STUDENT ROUTES ================= */}
        <Route element={<ProtectedRoute redirectTo="/candidate-login"
          allowedRoles={["candidate", "student"]} />}>
          {/* Candidate Layout (Header + Sidebar) */}
          <Route element={<CandidateLayout />}>
            <Route
              path="/candidate"
              element={<Navigate to="/candidate/dashboard" replace />}
            />
            <Route path="/Candidate/dashboard" element={<CandidateDashboard />} />
            <Route path="/candidate/settings" element={<Settings />} />

            {/* Student Post-Login Dashboard & Feature Pages */}
            <Route
              path="/student"
              element={<Navigate to="/student/dashboard" replace />}
            />
            <Route
              path="/student/dashboard"
              element={<StudentPostLoginDashboard />}
            />
            <Route path="/student/career-support" element={<CareerGuidance />} />
            <Route
              path="/student/career-support/enrolled"
              element={<CareerSupportDashboard />}
            />
            <Route
              path="/student/career-support/dashboard"
              element={<CareerSupportDashboard />}
            />
            <Route
              path="/student/career-support/booking"
              element={<CareerSupportDashboard />}
            />
            <Route path="/student/applications" element={<Application />} />
            <Route path="/student/applications/:id" element={<ApplicationDetail />} />
            <Route path="/student/profile" element={<MyProfile />} />
            <Route path="/student/notifications" element={<NotificationPage />} />

            <Route
              path="/my-profile"
              element={<Navigate to="/student/profile" replace />}
            />
            <Route
              path="/candidate/profile"
              element={<Navigate to="/student/profile" replace />}
            />

            {/* Student Premium Programs */}
            <Route
              path="/student/go-premium"
              element={<PlaceholderBlankPage pageName="go premium" />}
            />
            <Route
              path="/student/go-premium/internship-program"
              element={<StudentInternshipProgram />}
            />
            <Route
              path="/student/go-premium/internship-program/enrolled"
              element={<InternshipEnrollmentDashboard />}
            />
            <Route
              path="/student/internship-program"
              element={<StudentInternshipProgram />}
            />
            <Route
              path="/student/internship-program/enrolled"
              element={<InternshipEnrollmentDashboard />}
            />
            <Route
              path="/student/internship-enrollment"
              element={<InternshipEnrollmentDashboard />}
            />
            <Route
              path="/student/go-premium/corporate-launchpad"
              element={<CorporateLaunchpad />}
            />
            <Route
              path="/student/settings"
              element={<Settings />}
            />
            <Route
              path="/student/placeholder"
              element={<PlaceholderBlankPage pageName="placeholder" />}
            />

            {/* Student Opportunities & Applications */}
            <Route
              path="/student/opportunities/internships"
              element={<StudentInternshipList />}
            />
            <Route
              path="/student/opportunities/job-openings"
              element={<StudentJobOpenings />}
            />
            <Route
              path="/student/premium-opportunities"
              element={<ManagedHiring />}
            />
            <Route
              path="/student/premium-opportunities/:id"
              element={<PremiumOpportunitiesBrowse />}
            />
            <Route
              path="/student/premium-opportunities/:type/:id"
              element={<PremiumOpportunitiesBrowse />}
            />

            {/* Student Premium Opportunities Application Pages */}
            <Route
              path="/student/premium-opportunities/internship/:id/apply"
              element={<ApplyInternship />}
            />
            <Route
              path="/student/premium-opportunities/internship/apply"
              element={<ApplyInternship />}
            />
            <Route
              path="/student/premium-opportunities/internship/apply/:id"
              element={<ApplyInternship />}
            />

            <Route
              path="/student/premium-opportunities/job/:id/apply"
              element={<ApplyJobs />}
            />
            <Route
              path="/student/premium-opportunities/job/apply"
              element={<ApplyJobs />}
            />
            <Route
              path="/student/premium-opportunities/job/apply/:id"
              element={<ApplyJobs />}
            />

            <Route
              path="/student/premium-opportunities/apply/:id"
              element={<ApplyJobs />}
            />
            <Route
              path="/student/premium-opportunities/:id/apply"
              element={<ApplyJobs />}
            />
            {/* ========================================================
                STUDENT OPPORTUNITIES (Canonical Production Routes)
                - Internships: /student/opportunities/internship/:id
                - Jobs:        /student/opportunities/job/:id
                - Apply:       /student/opportunities/:type/:id/apply
               ======================================================== */}
            {/* Internships Browse */}
            <Route
              path="/student/opportunities/internship"
              element={<InternshipsBrowse />}
            />
            <Route
              path="/student/opportunities/internship/:id"
              element={<InternshipsBrowse />}
            />

            {/* Jobs Browse */}
            <Route
              path="/student/opportunities/job"
              element={<Job />}
            />
            <Route
              path="/student/opportunities/job/:id"
              element={<Job />}
            />

            {/* Application pages */}
            <Route
              path="/student/opportunities/internship/:id/apply"
              element={<ApplyInternship />}
            />
            <Route
              path="/student/opportunities/internship/apply"
              element={<ApplyInternship />}
            />
            <Route
              path="/student/opportunities/internship/apply/:id"
              element={<ApplyInternship />}
            />

            <Route
              path="/student/opportunities/job/:id/apply"
              element={<ApplyJobs />}
            />
            <Route
              path="/student/opportunities/job/apply"
              element={<ApplyJobs />}
            />
            <Route
              path="/student/opportunities/job/apply/:id"
              element={<ApplyJobs />}
            />

            {/* Legacy Backward Compatibility Redirects */}
            <Route
              path="/student/opportunities/internships"
              element={<StudentInternshipList />}
            />
            <Route
              path="/student/opportunities/internships/:slug"
              element={<ExploreOpportunityRedirect />}
            />
            <Route
              path="/student/opportunities/explore-opprtunity"
              element={<ExploreOpportunityRedirect />}
            />
            <Route
              path="/student/opportunities/explore-opprtunity/apply"
              element={<ExploreOpportunityApplyRedirect />}
            />
            <Route
              path="/student/opportunities/explore-opprtunity/apply/:id"
              element={<ExploreOpportunityApplyRedirect />}
            />
            <Route
              path="/opportunities/explore-opprtunity"
              element={<Navigate to="/student/opportunities/internship" replace />}
            />

            <Route
              path="/student/opportunities/job-openings"
              element={<StudentJobOpenings />}
            />
            <Route
              path="/student/opportunities/job-openings/:slug"
              element={<ExploreJobRedirect />}
            />
            <Route
              path="/student/opportunities/explore-job"
              element={<ExploreJobRedirect />}
            />
            <Route
              path="/student/opportunities/explore-job/apply"
              element={<ExploreJobApplyRedirect />}
            />
            <Route
              path="/student/opportunities/explore-job/apply/:id"
              element={<ExploreJobApplyRedirect />}
            />
            <Route
              path="/opportunities/explore-job"
              element={<Navigate to="/student/opportunities/job" replace />}
            />
            <Route
              path="/candidate/premium/internship-program/apply"
              element={<PremiumInternshipApplicationForm />}
            />
          </Route>

          {/* Candidate Onboarding Steps */}
          <Route path="/personal-info" element={<PersonalInfo />} />
          <Route path="/academic-credentials" element={<AcademicCredentials />} />
          <Route path="/work-experience" element={<WorkExperience />} />
          <Route path="/resume-upload" element={<ResumeUpload />} />
          <Route path="/career-preferences" element={<CareerPreferences />} />
        </Route>
        {/* ================= SECTION 4: 404 NOT FOUND ROUTE ================= */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};
export default PublicRoute;
