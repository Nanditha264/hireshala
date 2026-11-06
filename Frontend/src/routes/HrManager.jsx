import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ManagerPortalLayout from '../pages/hrmanagerportal/ManagerPortalLayout';
import ManagerDashboard from '../pages/hrmanagerportal/ManagerDashboard';

export default function ManagedHiringPortalRoute() {
  return (
    <Routes>
      <Route element={<ManagerPortalLayout />}>
        <Route index element={<ManagerDashboard />} />
        <Route path="dashboard" element={<ManagerDashboard />} />
        <Route path="*" element={<ManagerDashboard />} />
      </Route>
    </Routes>
  );
}
