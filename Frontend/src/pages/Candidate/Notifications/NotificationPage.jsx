import React, { useState } from "react";
import StudentPostLoginDashboard from "../Dashboard/Dashboard";
import NotificationDrawer from "./components/NotificationDrawer";

/**
 * NotificationPage
 * 
 * Renders the dashboard in background with the Notification Drawer open on the right.
 */
export default function NotificationPage() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative w-full min-h-screen">
      <StudentPostLoginDashboard />
      <NotificationDrawer 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
      />
    </div>
  );
}