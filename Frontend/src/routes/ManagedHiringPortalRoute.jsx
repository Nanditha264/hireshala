import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ManagedHiringPortalLayout from '../pages/managedhiringportal/ManagedHiringPortalLayout';
import ManagedHiringDashboard from '../pages/managedhiringportal/ManagedHiringDashboard';
import Loader from '../components/Common_ui/Loader/Loader';

export default function ManagedHiringPortalRoute() {
  return (
    <Suspense fallback={<Loader fullscreen />}>
      <Routes>
        <Route element={<ManagedHiringPortalLayout />}>
          <Route index element={<ManagedHiringDashboard />} />
          <Route path="dashboard" element={<ManagedHiringDashboard />} />
          <Route path="*" element={<Navigate to="" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

