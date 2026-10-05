import { createNotification } from "./notification.service.js";
import { NOTIFICATION_TYPES } from "../models/notification.model.js";

export const createWelcomeNotification = async (user, metadata = {}) => {
  const recipient = user?._id || user?.id;

  if (!recipient) {
    return null;
  }

  return createNotification({
    recipient,
    title: "Welcome to HireShala!",
    message: "Welcome to HireShala! Your account has been created successfully. We’re excited to have you with us.",
    type: NOTIFICATION_TYPES.WELCOME,
    metadata: {
      ...metadata,
      role: user.role,
    },
  });
};
