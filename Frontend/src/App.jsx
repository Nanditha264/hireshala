import { Routes, Route } from "react-router-dom";
import PublicRoute from "./routes/PublicRoute";
import { Toaster } from "react-hot-toast";
import RecuriterRoute from "./routes/RecuriterRoute";
import ScrollToTop from "./components/Common_ui/ScrollToTop";
import AdminRouter from "./routes/AdminRoute";

// apps
function App() {
  return (
    <>
      <ScrollToTop />
      {/* init */}
      <Routes>
        <Route path="/recruiter/*" element={<RecuriterRoute />} />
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