import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import PublicRoute from "./routes/PublicRoute";
import { Toaster } from "react-hot-toast";
import RecuriterRoute from "./routes/RecuriterRoute";
import RecruiterManageHiringRoute from "./routes/RecruiterManageHiringRoute";
import ScrollToTop from "./components/Common_ui/ScrollToTop";
import Loader from "./components/Common_ui/Loader/Loader";
import HrManagerRoute from "./routes/HrManagerRoute";

const AdminRouter = lazy(() => import("./routes/AdminRoute"));
const StudentPortalRoute = lazy(() => import("./routes/StudentPortalRoute"));

function RecruiterManageHiringRedirect() {
  const location = useLocation();
  const subPath = location.pathname.replace(/^\/recruiter-manage-hiring\/?/, "");
  const targetPath = subPath ? `/premium-hr-recruiter/${subPath}` : "/premium-hr-recruiter/dashboard";
  return <Navigate to={`${targetPath}${location.search}${location.hash}`} replace />;
}

// apps
function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Recruiter Routes */}
        <Route path="/recruiter/*" element={<RecuriterRoute />} />
        <Route path="/recruiter-manage-hiring/*" element={<RecruiterManageHiringRedirect />} />
        <Route path="/premium-hr-recruiter/*" element={<RecruiterManageHiringRoute />} />

        {/* HR Manager Route */}
        <Route path="/hr-manager/*" element={<HrManagerRoute />} />

        {/* Admin Portal Route */}
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<Loader fullscreen />}>
              <AdminRouter />
            </Suspense>
          }
        />

        {/* Student / Candidate Portal Route */}
        <Route
          path="/student/*"
          element={
            <Suspense fallback={<Loader fullscreen />}>
              <StudentPortalRoute />
            </Suspense>
          }
        />

        {/* Candidate Backward Compatibility Redirects */}
        <Route path="/candidate" element={<Navigate to="/student/dashboard" replace />} />
        <Route path="/candidate/dashboard" element={<Navigate to="/student/dashboard" replace />} />
        <Route path="/Candidate/dashboard" element={<Navigate to="/student/dashboard" replace />} />
        <Route path="/candidate/settings" element={<Navigate to="/student/settings" replace />} />
        <Route path="/candidate/profile" element={<Navigate to="/student/profile" replace />} />
        <Route
          path="/candidate/premium/internship-program/apply"
          element={<Navigate to="/student/premium/internship-program/apply" replace />}
        />
        <Route path="/my-profile" element={<Navigate to="/student/profile" replace />} />
        <Route
          path="/opportunities/explore-opprtunity"
          element={<Navigate to="/student/opportunities/internship" replace />}
        />
        <Route
          path="/opportunities/explore-job"
          element={<Navigate to="/student/opportunities/job" replace />}
        />

        {/* Public Landing Pages, Auth & 404 */}
        <Route path="/*" element={<PublicRoute />} />
      </Routes>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#333",
            color: "#fff",
          },
        }}
      />
    </>
  );
}

export default App;
