import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import PublicRoute from "./routes/PublicRoute";
import { Toaster } from "react-hot-toast";
import RecuriterRoute from "./routes/RecuriterRoute";
import RecruiterManageHiringRoute from "./routes/RecruiterManageHiringRoute";
import ScrollToTop from "./components/Common_ui/ScrollToTop";
import Loader from "./components/Common_ui/Loader/Loader";
import HrManagerRoute from "./routes/HrManager";

const AdminRouter = lazy(() => import("./routes/AdminRoute"));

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
        <Route path="/recruiter/*" element={<RecuriterRoute />} />
        <Route path="/recruiter-manage-hiring/*" element={<RecruiterManageHiringRedirect />} />
        <Route path="/premium-hr-recruiter/*" element={<RecruiterManageHiringRoute />} />
        <Route path="/hr-manager/*" element={<HrManagerRoute />} />
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<Loader fullscreen />}>
              <AdminRouter />
            </Suspense>
          }
        />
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
