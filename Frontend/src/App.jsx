import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import PublicRoute from "./routes/PublicRoute";
import { Toaster } from "react-hot-toast";
import RecuriterRoute from "./routes/RecuriterRoute";
import RecruiterManageHiringRoute from "./routes/RecruiterManageHiringRoute";
import ScrollToTop from "./components/Common_ui/ScrollToTop";
import Loader from "./components/Common_ui/Loader/Loader";
import HrManagerRoute from "./routes/HrManager";

const AdminRouter = lazy(() => import("./routes/AdminRoute"));

// apps
function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/recruiter/*" element={<RecuriterRoute />} />
        <Route path="/recruiter-manage-hiring/*" element={<RecruiterManageHiringRoute />} />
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
        reverseOrder={false}
        containerStyle={{ zIndex: 9999999 }}
      />
    </>
  );
}
export default App;
