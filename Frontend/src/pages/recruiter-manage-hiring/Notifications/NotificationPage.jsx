import { useState } from "react";
import RecuriterDashboard from "../Dashboard/component/RecuriterDashboard";
import NotificationDrawer from "./components/NotificationDrawer";

/**
 * NotificationPage (Recruiter Manage Hiring)
 * 
 * Renders the Recruiter Dashboard in background with the Notification Drawer open on the right.
 */
export default function NotificationPage() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative w-full min-h-screen">
      <RecuriterDashboard />
      <NotificationDrawer 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
      />
    </div>
  );
}
