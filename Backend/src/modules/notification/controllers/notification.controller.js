import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";

import {
  getMyNotifications, getUnreadCount, markAsRead, markAllAsRead,
} from "../services/notification.service.js";

export const getMyNotificationsController = asyncHandler(async (req, res) => {
  const notifications = await getMyNotifications(
    req.user, req.validatedQuery || req.query
  );

  return res.status(200).json(
    new ApiResponse(
      200, notifications, "Notifications fetched successfully."
    )
  );
});

export const getUnreadCountController = asyncHandler(async (req, res) => {
  const unreadCount = await getUnreadCount(req.user);

  return res.status(200).json(
    new ApiResponse(
      200,
      { unreadCount },  "Unread notification count fetched successfully."
    )
  );
});

export const markAsReadController = asyncHandler(async (req, res) => {
  const notification = await markAsRead(
    req.user,  (req.validatedParams || req.params).id
  );

  return res.status(200).json(
    new ApiResponse(
      200, notification, "Notification marked as read successfully."
    )
  );
});

export const markAllAsReadController = asyncHandler(async (req, res) => {
  const result = await markAllAsRead(req.user);

  return res.status(200).json(
    new ApiResponse(
      200,  result,  "All notifications marked as read successfully."
    )
  );
});
