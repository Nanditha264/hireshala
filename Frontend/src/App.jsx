import { Routes, Route } from "react-router-dom";
import PublicRoute from "./routes/PublicRoute";
import { Toaster } from "react-hot-toast";
import RecuriterRoute from "./routes/RecuriterRoute";
import RecruiterManageHiringRoute from "./routes/RecruiterManageHiringRoute";
import ScrollToTop from "./components/Common_ui/ScrollToTop";
import AdminRouter from "./routes/AdminRoute";
import ManagedHiringPortalRoute from "./routes/ManagedHiringPortalRoute";

// apps
function App() {
  return (
    <>
      <ScrollToTop />
      {/* init */}
      <Routes>
        <Route path="/recruiter/*" element={<RecuriterRoute />} />
        <Route path="/recruiter-manage-hiring/*" element={<RecruiterManageHiringRoute />} />
        <Route path="/managedhiringportal/*" element={<ManagedHiringPortalRoute />} />
        <Route path="/hr-manager/*" element={<ManagedHiringPortalRoute />} />
        <Route path="/admin/*" element={<AdminRouter />} />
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
