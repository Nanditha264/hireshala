import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loader from '../components/Common_ui/Loader/Loader';

const ManagerPortalLayout = lazy(() => import('../pages/hrmanagerportal/ManagerPortalLayout'));
const ManagerDashboard = lazy(() => import('../pages/hrmanagerportal/ManagerDashboard'));

export default function ManagedHiringPortalRoute() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<ManagerPortalLayout />}>
          <Route index element={<ManagerDashboard />} />
          <Route path="*" element={<ManagerDashboard />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
