import React from "react";
import CandidateNotificationDrawer from "../../../Candidate/Notifications/components/NotificationDrawer";
import {
  getRecruiterNotifications,
  getRecruiterUnreadNotificationCount,
  markRecruiterNotificationAsRead,
  markRecruiterAllNotificationsAsRead,
} from "../../../../services/recuriter/recruiter-notification";
import { recruiterProfile as getRecruiterProfile } from "../../../../services/recuriter/recruiter-profile";

export default function NotificationDrawer(props) {
  return (
    <CandidateNotificationDrawer
      {...props}
      isApiDriven={true}
      fetchNotificationsFn={getRecruiterNotifications}
      fetchUnreadCountFn={getRecruiterUnreadNotificationCount}
      markAsReadFn={markRecruiterNotificationAsRead}
      markAllAsReadFn={markRecruiterAllNotificationsAsRead}
      fetchProfileFn={getRecruiterProfile}
    />
  );
}
